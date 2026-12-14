const responses = {
    "what projects has yogesh built?": "Yogesh has built several projects, including AI Playground, Sanatan AI, and Hermes Agent. You can find more details on the projects page.",
    "explain his ai experience": "Yogesh has extensive experience in building production-ready AI applications, intelligent agents, RAG systems, and more. He has been working with AI for several years and has a deep understanding of the field.",
    "can yogesh help with ai consulting?": "Yes, Yogesh provides AI consulting services. You can find more details on the 'Work With Me' page.",
    "default": "I'm sorry, I don't have an answer for that. Please try asking another question."
};

function getResponse(query) {
    query = query.toLowerCase();
    return responses[query] || responses["default"];
}

