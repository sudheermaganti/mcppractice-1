"""
RAG System for Policy Wording Document
Loads PolicyWording PDF, chunks and embeds it, then answers questions using Ollama.
"""

import os
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_ollama import OllamaEmbeddings, ChatOllama
from langchain_community.vectorstores import FAISS
from langchain.chains import RetrievalQA
from langchain.prompts import PromptTemplate

POLICY_PDF = os.path.join(os.path.dirname(__file__), "PolicyWording")
EMBED_MODEL = "nomic-embed-text"   # pull with: ollama pull nomic-embed-text
CHAT_MODEL  = "llama3.2"
CHUNK_SIZE  = 800
CHUNK_OVERLAP = 100

QA_PROMPT = PromptTemplate(
    input_variables=["context", "question"],
    template="""You are an expert insurance policy analyst. Use only the context below
to answer the question. If the answer is not in the context, say
"This information is not covered in the policy document."

Context:
{context}

Question: {question}

Answer:""",
)


def build_vectorstore() -> FAISS:
    print("Loading policy document...")
    loader = PyPDFLoader(POLICY_PDF)
    pages = loader.load()

    print(f"Loaded {len(pages)} pages. Splitting into chunks...")
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP,
    )
    chunks = splitter.split_documents(pages)
    print(f"Created {len(chunks)} chunks. Building embeddings (this may take a minute)...")

    embeddings = OllamaEmbeddings(model=EMBED_MODEL)
    vectorstore = FAISS.from_documents(chunks, embeddings)
    print("Vector store ready.\n")
    return vectorstore


def build_qa_chain(vectorstore: FAISS) -> RetrievalQA:
    llm = ChatOllama(model=CHAT_MODEL, temperature=0)
    retriever = vectorstore.as_retriever(search_kwargs={"k": 5})
    return RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=retriever,
        chain_type_kwargs={"prompt": QA_PROMPT},
        return_source_documents=True,
    )


def main():
    vectorstore = build_vectorstore()
    qa_chain = build_qa_chain(vectorstore)

    print("Policy Q&A System ready. Ask anything about the policy.")
    print("Type 'quit' to exit.\n")

    while True:
        question = input("Your question: ").strip()
        if question.lower() in ("quit", "exit", "q"):
            break
        if not question:
            continue

        result = qa_chain.invoke({"query": question})
        print(f"\nAnswer: {result['result']}")

        sources = {doc.metadata.get("page", "?") + 1
                   for doc in result["source_documents"]
                   if isinstance(doc.metadata.get("page"), int)}
        if sources:
            print(f"Sources: pages {sorted(sources)}")
        print()


if __name__ == "__main__":
    main()
