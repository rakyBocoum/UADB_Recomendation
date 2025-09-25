import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import {
    Avatar,
    Chip,
    IconButton,
    Surface,
    Text,
    TextInput
} from 'react-native-paper';

import { useData } from '../../context/DataContext';

const ChatBotScreen = () => {
  const { chatMessages, addChatMessage } = useData();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    "Quelles sont mes meilleures recommandations ?",
    "Comment améliorer mon profil ?",
    "Quels prérequis pour l'IA ?",
    "Opportunités de stage",
    "Débouchés après mon cursus"
  ];

  const sendMessage = async (messageText = inputText) => {
    if (!messageText.trim()) return;

    // Ajouter le message utilisateur
    addChatMessage(messageText.trim(), false);
    setInputText('');
    setIsTyping(true);

    // Simuler la réponse du bot
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText.trim());
      addChatMessage(botResponse, true);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('recommandation') || message.includes('programme')) {
      return "Basé sur votre profil actuel en Licence 2 Informatique avec une moyenne de 15.2/20, je vous recommande :\n\n• Master Intelligence Artificielle (94% de compatibilité)\n• Master Cybersécurité (87% de compatibilité)\n• Master Data Science (82% de compatibilité)\n\nVoulez-vous plus de détails ?";
    }
    
    if (message.includes('améliorer') || message.includes('profil')) {
      return "Pour améliorer votre profil :\n\n📈 Renforcez vos compétences en :\n• Statistiques et probabilités\n• Programmation Python avancée\n• Machine Learning\n\n🎯 Projets recommandés :\n• Application IA\n• Contributions open source\n• Stage en entreprise tech";
    }
    
    if (message.includes('ia') || message.includes('intelligence artificielle')) {
      return "Pour le Master IA, les prérequis sont :\n\n✅ Déjà acquis :\n• Licence Informatique\n• Programmation Python\n• Bases algorithmique\n\n⚠️ À renforcer :\n• Mathématiques avancées\n• Statistiques\n• Machine Learning basique";
    }
    
    if (message.includes('stage')) {
      return "Opportunités de stage adaptées :\n\n🏢 Entreprises recommandées :\n• Startups IA (Dataiku, Hugging Face)\n• Grandes entreprises (Orange, Thales)\n• Laboratoires (INRIA, CNRS)\n\n⏰ Durée conseillée :\n• 3-6 mois";
    }
    
    if (message.includes('débouché') || message.includes('métier')) {
      return "Débouchés avec votre profil :\n\n💼 Métiers directs :\n• Développeur Full-Stack\n• Data Scientist\n• Ingénieur IA\n• Consultant IT\n\n💰 Salaires :\n• Junior : 35-45k€\n• Confirmé : 45-65k€\n• Senior : 65k€+";
    }
    
    return "Je comprends votre question. Je peux vous aider sur :\n\n• Vos recommandations de programmes\n• L'amélioration de votre profil\n• Les prérequis pour vos formations\n• Les opportunités de stage\n• Les débouchés professionnels\n\nN'hésitez pas à être plus spécifique !";
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const MessageBubble = ({ message }) => (
    <View style={[
      styles.messageContainer,
      message.isBot ? styles.botMessageContainer : styles.userMessageContainer
    ]}>
      {message.isBot && (
        <Avatar.Icon 
          size={32} 
          icon="robot" 
          style={styles.botAvatar}
        />
      )}
      <View style={[
        styles.messageBubble,
        message.isBot ? styles.botBubble : styles.userBubble
      ]}>
        <Text style={[
          styles.messageText,
          message.isBot ? styles.botText : styles.userText
        ]}>
          {message.text}
        </Text>
        <Text style={[
          styles.timeText,
          message.isBot ? styles.botTimeText : styles.userTimeText
        ]}>
          {formatTime(message.timestamp)}
        </Text>
      </View>
      {!message.isBot && (
        <Avatar.Text 
          size={32} 
          label="JD" 
          style={styles.userAvatar}
        />
      )}
    </View>
  );

  const TypingIndicator = () => (
    <View style={[styles.messageContainer, styles.botMessageContainer]}>
      <Avatar.Icon 
        size={32} 
        icon="robot" 
        style={styles.botAvatar}
      />
      <View style={[styles.messageBubble, styles.botBubble]}>
        <Text style={styles.typingText}>Assistant en train d'écrire...</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Messages */}
      <ScrollView 
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {chatMessages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isTyping && <TypingIndicator />}

        {/* Questions rapides */}
        {chatMessages.length === 1 && (
          <View style={styles.quickQuestionsContainer}>
            <Text style={styles.quickQuestionsTitle}>Questions fréquentes :</Text>
            {quickQuestions.map((question, index) => (
              <Chip
                key={index}
                mode="outlined"
                onPress={() => sendMessage(question)}
                style={styles.quickQuestionChip}
              >
                {question}
              </Chip>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Zone de saisie */}
      <Surface style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <TextInput
            mode="outlined"
            placeholder="Tapez votre message..."
            value={inputText}
            onChangeText={setInputText}
            style={styles.textInput}
            multiline
            maxLength={500}
          />
          <IconButton
            icon="send"
            size={24}
            onPress={() => sendMessage()}
            disabled={!inputText.trim() || isTyping}
            iconColor="#6200ee"
          />
        </View>
      </Surface>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 15,
    paddingBottom: 30,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'flex-end',
  },
  botMessageContainer: {
    justifyContent: 'flex-start',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 18,
    elevation: 1,
  },
  botBubble: {
    backgroundColor: 'white',
    marginLeft: 8,
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: '#6200ee',
    marginRight: 8,
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  botText: {
    color: '#333',
  },
  userText: {
    color: 'white',
  },
  timeText: {
    fontSize: 11,
    marginTop: 4,
  },
  botTimeText: {
    color: '#666',
    alignSelf: 'flex-start',
  },
  userTimeText: {
    color: 'rgba(255, 255, 255, 0.7)',
    alignSelf: 'flex-end',
  },
  botAvatar: {
    backgroundColor: '#6200ee',
  },
  userAvatar: {
    backgroundColor: '#FF9800',
  },
  typingText: {
    color: '#666',
    fontStyle: 'italic',
  },
  quickQuestionsContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
  },
  quickQuestionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#6200ee',
  },
  quickQuestionChip: {
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  inputContainer: {
    padding: 15,
    elevation: 8,
    backgroundColor: 'white',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    backgroundColor: 'transparent',
    marginRight: 8,
  },
});

export default ChatBotScreen;