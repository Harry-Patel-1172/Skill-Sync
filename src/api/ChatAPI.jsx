import { firestore } from "../firebaseConfig";
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, updateDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
export const sendMessage = async (chatID, userId, message) => {
    try {
        const messagesRef = collection(firestore, "chats", chatID, "messages");
        const newMessage = {
            text: message,
            senderId: userId,
            timestamp: serverTimestamp(),
        };
        await addDoc(messagesRef, newMessage);
        const chatRef = doc(firestore, "chats", chatID);
        const chatSnap = await getDoc(chatRef);

        if (chatSnap.exists()) {
            await updateDoc(chatRef, {
                lastMessage: message,
                timestamp: serverTimestamp()
            });
        } else {
            await setDoc(chatRef, {
                lastMessage: message,
                timestamp: serverTimestamp()
            }, { merge: true });
        }

        console.log("Message sent successfully!");
    } catch (error) {
        console.error("Error sending message: ", error);
    }
};

export const useChatMessages = (chatId) => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        if (!chatId) return;

        const q = query(collection(firestore, "chats", chatId, "messages"), orderBy("timestamp"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setMessages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        });

        return () => unsubscribe();
    }, [chatId]);

    return messages;
};