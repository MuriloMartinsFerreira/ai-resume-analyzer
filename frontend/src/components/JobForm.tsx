import TagInput from "./TagInput";

import type {
  JobFormData
} from "../types/api";


interface JobFormProps {
  data: JobFormData;
  onChange: (data: JobFormData) => void;
}


function JobForm({
  data,
  onChange,
}: JobFormProps) {

  function updateField<K extends keyof JobFormData>(
    field: K,
    value: JobFormData[K]
  ) {
    onChange({
      ...data,
      [field]: value,
    });
  }


  return (
    <section className="panel job-form">

      <h2>Job details</h2>


      <div>

        <label htmlFor="title">
          Job title *
        </label>

        <input
          id="title"
          type="text"
          value={data.title}
          onChange={(event) =>
            updateField(
              "title",
              event.target.value
            )
          }
        />

      </div>


      <div>

        <label htmlFor="company">
          Company
        </label>

        <input
          id="company"
          type="text"
          value={data.company}
          onChange={(event) =>
            updateField(
              "company",
              event.target.value
            )
          }
        />

      </div>


      <div>

        <label htmlFor="description">
          Job description *
        </label>

        <textarea
          id="description"
          value={data.description}
          onChange={(event) =>
            updateField(
              "description",
              event.target.value
            )
          }
        />

      </div>


      <TagInput
        label="Required skills"
        values={data.requiredSkills}
        onChange={(values) =>
          updateField(
            "requiredSkills",
            values
          )
        }
        placeholder="Example: Python"
      />


      <TagInput
        label="Desired skills"
        values={data.desiredSkills}
        onChange={(values) =>
          updateField(
            "desiredSkills",
            values
          )
        }
        placeholder="Example: Docker"
      />


      <TagInput
        label="Responsibilities"
        values={data.responsibilities}
        onChange={(values) =>
          updateField(
            "responsibilities",
            values
          )
        }
        placeholder="Example: Develop REST APIs"
      />


      <TagInput
        label="Requirements"
        values={data.requirements}
        onChange={(values) =>
          updateField(
            "requirements",
            values
          )
        }
        placeholder="Example: Computer Science student"
      />

      <div>

        <label htmlFor="location">
          Location
        </label>

        <input
          id="location"
          type="text"
          value={data.location}
          onChange={(event) =>
            updateField(
              "location",
              event.target.value
            )
          }
        />

      </div>


      <div>

        <label htmlFor="employmentType">
          Employment type
        </label>

        <select
          id="employmentType"
          value={data.employmentType}
          onChange={(event) =>
            updateField(
              "employmentType",
              event.target.value
            )
          }
        >
          <option value="">
            Select
          </option>

          <option value="Internship">
            Internship
          </option>

          <option value="Full-time">
            Full-time
          </option>

          <option value="Part-time">
            Part-time
          </option>

          <option value="Contract">
            Contract
          </option>
        </select>

      </div>


      <div>

        <label htmlFor="level">
          Seniority Level
        </label>

        <select
          id="level"
          value={data.level}
          onChange={(event) =>
            updateField(
              "level",
              event.target.value
            )
          }
        >
          <option value="">
            Select
          </option>

          <option value="Intern">
            Intern
          </option>

          <option value="Junior">
            Junior
          </option>

          <option value="Mid-level">
            Mid-level
          </option>

          <option value="Senior">
            Senior
          </option>
        </select>

      </div>

    </section>
  );
}


export default JobForm;