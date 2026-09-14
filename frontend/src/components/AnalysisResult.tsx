import type { AnalyzeResponse } from "../types/api";

interface AnalysisResultProps {
  result: AnalyzeResponse;
}

function AnalysisResult({
  result,
}: AnalysisResultProps) {
  const { analysis } = result;

  return (
    <section>
      <h2>Analysis Result</h2>

      <div>
        <h3>Compatibility Score</h3>

        <strong>
          {analysis.score}/100
        </strong>
      </div>

      <div>
        <h3>Summary</h3>

        <p>
          {analysis.summary}
        </p>
      </div>

      <div>
        <h3>Matched Skills</h3>

        {analysis.matched_skills.length > 0 ? (
          <ul>
            {analysis.matched_skills.map(
              (skill) => (
                <li key={skill}>
                  {skill}
                </li>
              )
            )}
          </ul>
        ) : (
          <p>No matching skills found.</p>
        )}
      </div>

      <div>
        <h3>Missing Skills</h3>

        {analysis.missing_skills.length > 0 ? (
          <ul>
            {analysis.missing_skills.map(
              (skill) => (
                <li key={skill}>
                  {skill}
                </li>
              )
            )}
          </ul>
        ) : (
          <p>
            No missing skills identified.
          </p>
        )}
      </div>

      <div>
        <h3>Strengths</h3>

        {analysis.strengths.length > 0 ? (
          <ul>
            {analysis.strengths.map(
              (strength) => (
                <li key={strength}>
                  {strength}
                </li>
              )
            )}
          </ul>
        ) : (
          <p>No strengths identified.</p>
        )}
      </div>

      <div>
        <h3>Recommendations</h3>

        {analysis.recommendations.length > 0 ? (
          <ul>
            {analysis.recommendations.map(
              (recommendation) => (
                <li key={recommendation}>
                  {recommendation}
                </li>
              )
            )}
          </ul>
        ) : (
          <p>
            No recommendations available.
          </p>
        )}
      </div>
    </section>
  );
}

export default AnalysisResult;