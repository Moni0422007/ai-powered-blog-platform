from textblob import TextBlob

def analyze(comment):
    polarity = TextBlob(comment).sentiment.polarity
    if polarity < -0.3:
        return "Negative"
    elif polarity > 0.3:
        return "Positive"
    return "Neutral"
