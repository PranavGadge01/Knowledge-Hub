package edu.knowledgehub.student.service;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import java.security.*;
import java.util.*;
public final class Passwords {
 private static final int ROUNDS=600_000; private static final SecureRandom RANDOM=new SecureRandom();
 private Passwords(){}
 private static byte[] derive(char[] value,byte[] salt,int rounds){PBEKeySpec key=new PBEKeySpec(value,salt,rounds,256);try{return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(key).getEncoded();}catch(GeneralSecurityException e){throw new IllegalStateException(e);}finally{key.clearPassword();}}
 public static String hash(char[] value){byte[] salt=new byte[16];RANDOM.nextBytes(salt);try{return ROUNDS+"$"+Base64.getEncoder().encodeToString(salt)+"$"+Base64.getEncoder().encodeToString(derive(value,salt,ROUNDS));}finally{Arrays.fill(value,(char)0);}}
 public static boolean matches(char[] value,String encoded){try{String[] p=encoded.split(java.util.regex.Pattern.quote("$"));int rounds=Integer.parseInt(p[0]);if(rounds<100_000||rounds>2_000_000)return false;return MessageDigest.isEqual(Base64.getDecoder().decode(p[2]),derive(value,Base64.getDecoder().decode(p[1]),rounds));}catch(IllegalArgumentException|ArrayIndexOutOfBoundsException e){return false;}finally{Arrays.fill(value,(char)0);}}
}
