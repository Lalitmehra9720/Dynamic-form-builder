import {FormSchema} from "./types";

export const exampleSchema: FormSchema = {
  title: "Job Application Form",
  fields: [
    {
      id: "fullName",
      label: "Full Name",
      type: "text",
      required: true,
      placeholder: "Enter your name",
    },
    {
      id: "employment",
      label: "Employment Status",
      type: "select",
      required: true,
      asyncOptionsKey: "employmentOptions",
    },
    {
      id: "company",
      label: "Company Name",
      type: "text",
      condition: {
        fieldId: "employment",
        equals: "employed",
      },
    },
    {
      id: "skills",
      label: "Skills",
      type: "repeater",
      fields: [
        {
          id: "skillName",
          label: "Skill",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};
