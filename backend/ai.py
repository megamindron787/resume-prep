from google import genai
import json
import os
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generateQuestions(resume_text:str,job:str):
    prompt = f"""
    You are an experienced technical interviewer.

    The candidate is applying for the following position:
    {job}

    Based on the candidate's resume and selected job role,
    generate exactly 5 personalized interview questions.

    Requirements:

    1. Questions must be relevant to the selected job role.
    2. Questions must be based on the candidate's actual
       experience and skills mentioned in the resume.
    3. Prioritize skills and technologies relevant to the
       selected job role.
    4. Include questions that test the candidate's practical
       understanding, not just definitions.
    5. Include questions about projects where relevant.
    6. Vary the difficulty of the questions.
    7. Do not invent experience or skills that aren't
       mentioned in the resume.

        Return your response in valid JSON format.
    Do not include markdown, code blocks, or additional explanations.

    Use this exact structure:
    {{
        "questions": [
            "question 1",
            "question 2",
            "question 3",
            "question 4",
            "question 5"
        ]
    }}
    Resume:
    {resume_text}
    """

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents = prompt
    )

    return json.loads(response.text)

def evaluateAnswers(resume_text:str,job:str,questions:list[str],answers:list[str]):
    prompt = f"""
    You are an experienced technical interviewer.

    Evaluate the candidate's interview performance.

    Job role:
    {job}

    Candidate's resume:
    {resume_text}

    Interview questions:
    {questions}

    Candidate's answers:
    {answers}

    Evaluate each answer based on:
    1. Technical correctness.
    2. Relevance to the question.
    3. Clarity of explanation.
    4. Depth of understanding.

    Do not award marks simply for using technical keywords.
    Evaluate the actual understanding demonstrated.

    Do not assume the candidate has experience that isn't
    supported by their resume or answer.

    For every answer, provide:
    - The original question.
    - A score out of 10.
    - Feedback explaining the score.
    - Suggestions for improving the answer.

    Also provide:
    - An overall score out of 10.
    - Overall feedback about the candidate's performance.

    Return your response in valid JSON format.
    Do not include markdown, code blocks, or additional explanations.

    Use this exact structure:
    {{
        "overall_score": 0,
        "answers": [
            {{
                "question": "Original question",
                "score": 0,
                "feedback": "Your feedback",
                "improvement": "How to improve"
            }}
        ],
        "overall_feedback": "Overall performance feedback"
    }}

    Return exactly 5 evaluated answers.
    """
    response = client.models.generate_content(
         model="gemini-2.5-flash",
         contents = prompt
    )

    return json.loads(response.text)

