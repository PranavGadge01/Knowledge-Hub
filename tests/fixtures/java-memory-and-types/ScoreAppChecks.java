import java.util.List;

public class ScoreAppChecks {
    static void reject(Runnable call) {
        try {
            call.run();
        } catch (IllegalArgumentException expected) {
            return;
        }
        throw new AssertionError("Expected rejection");
    }

    public static void main(String[] args) {
        ScoreApp.StudentScore score = ScoreApp.parse(" समीर , +90 ");
        if (!score.name().equals("समीर") || score.marks() != 90) throw new AssertionError();
        for (String row : List.of("Bad,", "Bad,xyz", ",90", "Bad,101", "Bad,-1",
                "Bad,1,2", "Bad,2147483648")) {
            reject(() -> ScoreApp.parse(row));
        }
        ScoreApp.Repository<ScoreApp.StudentScore> repository = new ScoreApp.Repository<>();
        repository.add(score);
        try {
            repository.all().clear();
            throw new AssertionError("Repository view must be immutable");
        } catch (UnsupportedOperationException expected) {
            if (repository.all().size() != 1) throw new AssertionError();
        }
        reject(() -> ScoreApp.report(List.of()));
        if (ScoreApp.average(List.of(85, 90, 76)) != 251.0 / 3) throw new AssertionError();
        System.out.println("ScoreApp validation, immutable snapshot, average and empty report checks passed.");
    }
}
