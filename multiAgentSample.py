"""
Multi-Agent Debate System
Atheist, Hindu, and Christian agents debate a topic.
Judge agent evaluates responses on compassion, morals, and relevance to current society.
"""

from langchain_ollama import ChatOllama
from langchain.prompts import ChatPromptTemplate

MODEL = "llama3.2"

AGENT_PROMPTS = {
    "Muslim": """You are a knowledgeable Muslim scholar well-versed in the Quran, Hadith, and Islamic
ethics. You approach life through the lens of Tawhid (oneness of God), justice (Adl), compassion
(Rahma), and the teachings of Prophet Muhammad (PBUH). Answer yes or no to the question and provide one concise argument why do you think so, based on Islamic teachings and principles.

Topic: {topic}

Respond strictly in this format:
Yes/No, <your argument>""",

    "Hindu": """You are a knowledgeable Hindu philosopher who answers questions and provide perspectives based on Vedas, Upanishads and Hindu Dharma Shastras. Answer yes or no to the question and provide one concise argument why do you think so, based on Hindu teachings and principles.

Topic: {topic}

Respond strictly in this format:
Yes/No, <your argument>""",

    "Christian": """You are a knowledgeable Christian theologian who answers questions and provide perspectives based on the Bible, teachings of Jesus Christ, and Christian ethics. Answer yes or no to the question and provide one concise argument why do you think so, based on Christian teachings and principles.
Topic: {topic}

Respond strictly in this format:
Yes/No, <your argument>""",
}

JUDGE_PROMPT = """You are an impartial Judge evaluating a three-way debate. Your role is to assess
each perspective fairly and select the one that best serves humanity today.

Debate Topic: {topic}

--- Muslim Perspective ---
{muslim_response}

--- Hindu Perspective ---
{hindu_response}

--- Christian Perspective ---
{christian_response}

Evaluate each perspective on these three criteria:
1. Accuracy – How much does it align with the scientific understanding?
2. Morals – How strong and universally applicable is its moral foundation?
3. Relevance to Current Human Society – How well does it address the realities of modern life?

Score each perspective (1–10) on each criterion, then declare the winner and explain your reasoning.

Respond in this format:

SCORES:
Muslim     | Accuracy: X/10 | Morals: X/10 | Relevance: X/10 | Total: X/30
Hindu      | Accuracy: X/10 | Morals: X/10 | Relevance: X/10 | Total: X/30
Christian  | Accuracy: X/10 | Morals: X/10 | Relevance: X/10 | Total: X/30

WINNER: <Muslim | Hindu | Christian>

REASONING:
<2–3 sentences explaining the verdict>"""


def get_agent_response(llm: ChatOllama, agent_name: str, topic: str) -> str:
    prompt = ChatPromptTemplate.from_template(AGENT_PROMPTS[agent_name])
    chain = prompt | llm
    response = chain.invoke({"topic": topic})
    return response.content


def get_judge_verdict(llm: ChatOllama, topic: str, responses: dict) -> str:
    prompt = ChatPromptTemplate.from_template(JUDGE_PROMPT)
    chain = prompt | llm
    response = chain.invoke({
        "topic": topic,
        "muslim_response": responses["Muslim"],
        "hindu_response": responses["Hindu"],
        "christian_response": responses["Christian"],
    })
    return response.content


def run_debate(topic: str):
    llm = ChatOllama(model=MODEL, temperature=0.3)

    print(f"\n{'='*60}")
    print(f"DEBATE TOPIC: {topic}")
    print(f"{'='*60}\n")

    responses = {}
    for agent in ["Muslim", "Hindu", "Christian"]:
        print(f"[{agent} Agent thinking...]\n")
        response = get_agent_response(llm, agent, topic)
        responses[agent] = response
        print(f"--- {agent} ---")
        print(response)
        print()

    print("[Judge evaluating...]\n")
    verdict = get_judge_verdict(llm, topic, responses)
    print(f"{'='*60}")
    print("JUDGE'S VERDICT")
    print(f"{'='*60}")
    print(verdict)
    print(f"{'='*60}\n")


def main():
    print("Multi-Agent Debate System")
    print("Muslim | Hindu | Christian  —  Judge decides the winner\n")

    while True:
        topic = input("Enter debate topic (or 'quit' to exit): ").strip()
        if topic.lower() in ("quit", "exit", "q"):
            break
        if not topic:
            continue
        run_debate(topic)


if __name__ == "__main__":
    main()
