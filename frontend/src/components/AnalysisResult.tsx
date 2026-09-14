import type { AnalyzeResponse } from "../types/api";
import "./AnalysisResult.css";

interface AnalysisResultProps {
  result: AnalyzeResponse;
}

function AnalysisResult({
  result,
}: AnalysisResultProps) {
  const { analysis } = result;

  return (
    <section className="analysis-result">

      <h2>Analysis Result</h2>

      <div className="score-container">

        <div className="score">
          {analysis.score}/100
        </div>

        <span className="score-label">
          Compatibility Score
        </span>

      </div>


      <div className="analysis-section">

        <h3>Summary</h3>

        <p>
          {analysis.summary}
        </p>

      </div>


      <div className="skills-grid">

        <div className="skill-list">

          <h3>
            ✓ Matched Skills
          </h3>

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

            <p>
              No matching skills found.
            </p>

          )}

        </div>


        <div className="skill-list">

          <h3>
            ✗ Missing Skills
          </h3>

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

      </div>


      <div className="analysis-section">

        <h3>Strengths</h3>

        <ul className="strengths">

          {analysis.strengths.map(
            (strength) => (
              <li key={strength}>
                {strength}
              </li>
            )
          )}

        </ul>

      </div>


      <div className="analysis-section">

        <h3>Recommendations</h3>

        <ul className="recommendations">

          {analysis.recommendations.map(
            (recommendation) => (
              <li key={recommendation}>
                {recommendation}
              </li>
            )
          )}

        </ul>

      </div>

    </section>
  );
}

export default AnalysisResult;