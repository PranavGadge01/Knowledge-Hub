package edu.knowledgehub.student.model;
/** Student: detail=email; Course/Department: detail=code. */
public record Row(long id, String name, String detail, Long parentId) {
 public long getId(){return id;} public String getName(){return name;} public String getDetail(){return detail;} public Long getParentId(){return parentId;}
}
