"""
Current Affairs Agent using LangChain + Ollama + DuckDuckGo Search
"""

from langchain_ollama import ChatOllama
from langchain_community.tools import DuckDuckGoSearchRun
from langchain.agents import AgentExecutor, create_react_agent
from langchain.prompts import PromptTemplate

SYSTEM_PROMPT = """You are a helpful assistant that answers questions about current affairs.
Use the search tool to find up-to-date information before answering.

You have access to the following tools:

{tools}

Use the following format:

Question: the input question you must answer
Thought: you should always think about what to do
Action: the action to take, should be one of [{tool_names}]
Action Input: the input to the action
Observation: the result of the action
... (this Thought/Action/Action Input/Observation can repeat N times)
Thought: I now know the final answer
Final Answer: the final answer to the original input question

Begin!

Question: {input}
Thought:{agent_scratchpad}"""


def build_agent():
    llm = ChatOllama(model="llama3.2", temperature=0)
    search = DuckDuckGoSearchRun()
    tools = [search]

    prompt = PromptTemplate.from_template(SYSTEM_PROMPT)
    agent = create_react_agent(llm, tools, prompt)

    return AgentExecutor(agent=agent, tools=tools, verbose=True, max_iterations=1)


def main():
    agent_executor = build_agent()
    print("Current Affairs Agent (type 'quit' to exit)\n")

    while True:
        query = input("Ask me anything about current affairs: ").strip()
        if query.lower() in ("quit", "exit", "q"):
            break
        if not query:
            continue

        result = agent_executor.invoke({"input": query})
        print(f"\nAnswer: {result['output']}\n")


if __name__ == "__main__":
    main()
