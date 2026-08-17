from transformers import pipeline

nlp_model = pipeline("question-answering", model="distilbert-base-uncased-distilled-squad")

def answer_question(question, context):
    result = nlp_model({'question': question, 'context': context})
    return result['answer']
