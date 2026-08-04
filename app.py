from flask import Flask, render_template, request, jsonify
from datetime import datetime
import random

app = Flask(__name__)

def get_bot_reply(message):
    text = message.lower().strip()

    # 1
    if "hello" in text:
        return "Hello! How can I help you today?"

    # 2
    elif "hi" in text:
        return "Hi there! What can I do for you?"

    # 3
    elif "hey" in text:
        return "Hey! How’s it going?"

    # 4
    elif "how are you" in text:
        return "I'm doing great! Thanks for asking 😊"

    # 5
    elif "what are you doing" in text:
        return "I'm here to assist you anytime!"

    # 6
    elif "what is your name" in text or "your name" in text:
        return "I am PyBot, your chatbot assistant."

    # 7
    elif "who created you" in text:
        return "I was created by a developer using Python and JavaScript."

    # 8
    elif "what time is it" in text or "time" in text:
        return "Current time is: " + datetime.now().strftime("%I:%M %p")

    # 9
    elif "today's date" in text or "date" in text:
        return "Today's date is: " + datetime.now().strftime("%d-%m-%Y")

    # 10
    elif "tell me a joke" in text:
        return "Why do programmers prefer dark mode? Because light attracts bugs 😄"

    # 11
    elif "make me laugh" in text:
        return "Why did the computer go to therapy? It had too many problems 😂"

    # 12
    elif "help" in text:
        return "I can help with greetings, jokes, time, and basic questions."

    # 13
    elif "what can you do" in text:
        return "I can chat, tell jokes, show time, and answer simple questions."

    # 14
    elif "what is python" in text:
        return "Python is a popular programming language used for web, AI, and automation."

    # 15
    elif "what is html" in text:
        return "HTML is used to create the structure of web pages."

    # 16
    elif "bye" in text:
        return "Goodbye! Have a great day 👋"

    # 17
    elif "exit" in text:
        return "Exiting chat... See you soon!"

    # 18
    elif "weather" in text:
        return "I can't check live weather, but you can search Google for updates."

    # 19
    elif "thank you" in text or "thanks" in text:
        return "You're welcome! 😊"

    # 20
    elif "who are you" in text:
        return "I am PyBot, a simple chatbot built using Flask."

    else:
        return "Sorry, I don't understand that. Try asking something else."

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/get", methods=["POST"])
def chatbot_response():
    user_message = request.json.get("message", "")
    bot_reply = get_bot_reply(user_message)
    return jsonify({"reply": bot_reply})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)