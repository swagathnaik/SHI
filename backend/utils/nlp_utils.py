def search_evidence(query, entries, model):
    results = []
    for entry in entries:
        context = entry.get('content', '') or entry.get('message', '')
        if query.lower() in context.lower():
            results.append(entry)
        else:
            answer = model({'question': query, 'context': context})
            if answer['score'] > 0.5:
                results.append(entry)
    return results

def chat_analysis(chats, model):
    analyzed = []
    for chat in chats:
        sentiment = model({'question': "What is the sentiment?", 'context': chat['message']})['answer']
        analyzed.append({**chat, "sentiment": sentiment})
    return analyzed

def call_analysis(calls):
    # Add call type analysis, foreign number flagging, etc.
    return calls
