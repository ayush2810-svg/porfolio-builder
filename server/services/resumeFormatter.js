const formatResumeToText = (resume) => {
  return `
Name:
${resume.fullname || ""}

Summary:
${resume.summary || ""}

Skills:
${resume.skills?.join(", ") || ""}

Experience:
${
  resume.experience
    ?.map(
      (exp) => `
Company: ${exp.company || ""}
Role: ${exp.role || ""}
Responsibilities:
${exp.responsibilities?.join(", ") || ""}
`
    )
    .join("\n") || ""
}

Education:
${
  resume.education
    ?.map(
      (edu) => `
Degree: ${edu.degree || ""}
Institution: ${edu.institute || ""}
`
    )
    .join("\n") || ""
}

Projects:
${
  resume.projects
    ?.map(
      (project) => `
Title: ${project.title || ""}
Description: ${project.description || ""}
Technologies:
${project.technologies?.join(", ") || ""}
`
    )
    .join("\n") || ""
}

Achievements:
${resume.achievements?.join(", ") || ""}

Certifications:
${resume.certifications?.join(", ") || ""}

Languages:
${resume.languages?.join(", ") || ""}
`;
};

module.exports = { formatResumeToText };