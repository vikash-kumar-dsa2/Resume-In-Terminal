#!/usr/bin/env node
import boxen from "boxen";
import chalk from "chalk";
import wrap from "wrap-ansi";

const name = chalk.bold("Vikash Kumar");
const role = chalk.white("Software Engineer • Gurgaon, India");
const about = wrap("Software Engineer with experience in building scalable web applications, APIs, and intelligent systems. Strong focus on backend development, natural language processing (NLP), and integrating machine learning models into real-world applications. Skilled in designing clean architectures, automating workflows, and applying AI/LLM techniques to extract insights from unstructured data. Passionate about solving complex problems, delivering high-quality solutions, and continuously learning modern technologies.", 60);

const contact = [
  `${chalk.bold("LinkedIn:")} https://www.linkedin.com/in/vikash-kumar-b51448191`,
  `${chalk.bold("LeetCode:")} https://leetcode.com/u/vikash_kumar_dsa2/`,
  `${chalk.bold("Email:")} vikash.kumar.dsa2@gmail.com`
].join("\n");

const skills = [
  "Python ,Javascript ,C# (dotnet), AWS step functions,lambda, docker,ECS,SQS"
].join("\n");

const experience = [
  chalk.bold("Neurosensum — Software Engineer (2022–Present)"),
  "  • Designed and developed scalable Web APIs using ASP.NET Core for a survey application, supporting dynamic question creation and efficient response collection, with an emphasis on performance, maintainability, and clean architecture.",
  "  • Implemented advanced text analysis for open-ended survey responses by integrating large language models (LLMs), enabling automated sentiment analysis, keyword extraction, and thematic categorization to enhance data-driven insights.",
  "  • Developed an automated pipeline using large language models (LLMs) to extract and generate meaningful topics and subtopics from open-ended survey responses, significantly improving data categorization and enabling deeper insight generation.",
  "",
  
  chalk.bold("GetOnDemandTeam — Software Engineer Intern (02/2021–05/2021)"),
  "  • Worked on a chatbot project focused on training the model with user-defined intents, enabling the system to accurately interpret diverse user queries and respond contextually.",
  "  • Designed workflows to handle intent recognition, entity extraction, and dynamic response generation using natural language understanding (NLU) techniques.",
  "  • Utilized TensorFlow, Keras, NLTK, and NumPy for model training, NLP processing, and deployment."
].join("\n");

const education = [
  chalk.bold("Gurukul Kangri University — B.Tech(Computer Science & Engineering)")
].join("\n");

const boxContent = [
  name,
  role,
  "",
  chalk.underline("About"),
  about,
  "",
  chalk.underline("Contact"),
  contact,
  "",
  chalk.underline("Skills"),
  skills,
  "",
  chalk.underline("Experience"),
  experience,
  "",
  chalk.underline("Education"),
  education
].join("\n");

console.log(
  boxen(boxContent, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "green"
  })
);
