from transformers import AutoTokenizer, AutoModelForCausalLM
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(levelname)s: %(message)s')
logger = logging.getLogger(__name__)

tokenizer = AutoTokenizer.from_pretrained("gpt2")
model = AutoModelForCausalLM.from_pretrained("gpt2")

def generate_text(prompt, max_length=500):
    logger.info(f"Input prompt: '{prompt}'")
    logger.info(f"Input length: {len(prompt)} characters")
    
    # Tokenize
    model_input = tokenizer(prompt, return_tensors="pt")
    
    # Log tokenization details
    token_ids = model_input['input_ids'].tolist()[0]
    tokens = tokenizer.convert_ids_to_tokens(token_ids)
    logger.info(f"Tokens: {tokens}")
    logger.info(f"Token count: {len(tokens)}")
    logger.info(f"Token IDs: {token_ids}")
    if 'attention_mask' in model_input:
        logger.info(f"Attention mask: {model_input['attention_mask'].tolist()[0]}")
    
    # Generate with parameters to prevent repetition
    output = model.generate(
        **model_input,
        max_new_tokens=20,
        max_length=max_length,
        no_repeat_ngram_size=2,  # Prevent repeating 2-grams
        top_k=50,  # Sample from top 50 tokens
        top_p=0.95,  # Use nucleus sampling (cumulative probability 0.95)
        temperature=0.7,  # Control randomness (lower = more deterministic)
        do_sample=True,  # Use sampling instead of greedy decoding
        early_stopping=True  # Stop when EOS token is generated
    )
    
    # Log generation details
    output_ids = output[0].tolist()
    logger.info(f"Generated token IDs: {output_ids}")
    logger.info(f"Total output tokens: {len(output_ids)}")
    
    # Decode
    generated_text = tokenizer.decode(output[0], skip_special_tokens=True)
    logger.info(f"Generated text: '{generated_text}'")
    
    return generated_text

if __name__ == "__main__":
    prompt = "Once upon a time"
    generated_text = generate_text(prompt)
    print(f"\n{generated_text}")