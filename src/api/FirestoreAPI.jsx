import { firestore } from "../firebaseConfig";
import {
  addDoc,
  collection,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  query,
  where,
  setDoc,
  deleteDoc,
  getDoc,
  getDocs
} from "firebase/firestore";
import { toast } from "react-toastify";

let postRef = collection(firestore, "posts");
let userRef = collection(firestore, "users");
let likeRef = collection(firestore, "likes");
let commentsRef = collection(firestore, "comments");
let connectionRef = collection(firestore, "connections");

export const postStatus = (object) => {

  addDoc(postRef, object)
    .then(() => {
      toast.success('Post has been added Succesfully!');
    })
    .catch((err) => {
      console.log(err);
    });
};
export const getStatus = (setAllStatus) => {
  onSnapshot(postRef, (response) => {
    setAllStatus(response.docs.map((docs) => {
      return { ...docs.data(), id: docs.id };
    }));
  });
};

export const getAllUsers = (setAllUsers) => {
  onSnapshot(userRef, (response) => {
    setAllUsers(
      response.docs.map((docs) => {
        return { ...docs.data(), id: docs.id };
      })
    );
  });
};
export const getAllFollowers = (currentUser, setFollowers) => {
  try {
    const followersQuery = query(connectionRef, where("targetID", "==", currentUser.id));

    onSnapshot(followersQuery, (response) => {
      const followerConnections = response.docs.map((doc) => doc.data().userID);
      const followerUsers = [];

      followerConnections.forEach((userID) => {
        const userDoc = doc(userRef, userID);
        onSnapshot(userDoc, (userResponse) => {
          followerUsers.push({ ...userResponse.data(), id: userID });
          if (followerUsers.length === followerConnections.length) {
            setFollowers(followerUsers);
          }
        });
      });
    });
  } catch (err) {
    console.log(err);
  }
};

export const getAllFollowing = (currentUser, setFollowing) => {
  try {
    const followingQuery = query(connectionRef, where("userID", "==", currentUser.id));

    onSnapshot(followingQuery, (response) => {
      const followingConnections = response.docs.map((doc) => doc.data().targetID);
      const followingUsers = [];

      followingConnections.forEach((userID) => {
        const userDoc = doc(userRef, userID);
        onSnapshot(userDoc, (userResponse) => {
          followingUsers.push({ ...userResponse.data(), id: userID });
          if (followingUsers.length === followingConnections.length) {
            setFollowing(followingUsers);
          }
        });
      });
    });
  } catch (err) {
    console.log(err);
  }
};

export const getFollowersCount = (currentUser, setFollowersCount) => {
  try {
    const followersQuery = query(connectionRef, where("targetID", "==", currentUser.id));

    onSnapshot(followersQuery, (response) => {
      const followersCount = response.docs.length;
      setFollowersCount(followersCount);
    });
  } catch (err) {
    console.log(err);
  }
};

export const getFollowingCount = (currentUser, setFollowingCount) => {
  try {
    const followingQuery = query(connectionRef, where("userID", "==", currentUser.id));

    onSnapshot(followingQuery, (response) => {
      const followingCount = response.docs.length;
      setFollowingCount(followingCount);
    });
  } catch (err) {
    console.log(err);
  }
};

export const postUserData = (object) => {
  addDoc(userRef, object)
    .then(() => { })
    .catch((err) => {
      console.log(err);
    });
};

export const getCurrentUser = (setCurrentUser) => {
  onSnapshot(userRef, (response) => {
    setCurrentUser(
      response.docs.map((docs) => {
        return { ...docs.data(), id: docs.id };
      }).filter((item) => {
        return item.email === localStorage.getItem('userEmail');
      })[0]
    );
  });
};

export const editProfile = (userID, payload) => {
  let userToEdit = doc(userRef, userID);

  updateDoc(userToEdit, payload)
    .then(() => {
      toast.success('Profile has been updated Succesfully!');
    })
    .catch((err) => {
      console.log(err);
    });
};
export const getSingleStatus = (setAllStatus, id) => {
  const singlePostQuery = query(postRef, where("userID", "==", id));
  onSnapshot(singlePostQuery, (response) => {
    setAllStatus(
      response.docs.map((docs) => {
        return { ...docs.data(), id: docs.id };
      })
    );
  });
};

export const getSingleUser = (setCurrentUser, email) => {
  const singleUserQuery = query(userRef, where("email", "==", email));
  onSnapshot(singleUserQuery, (response) => {
    setCurrentUser(
      response.docs.map((docs) => {
        return { ...docs.data(), id: docs.id };
      })[0]
    );
  });
};

export const likePost = (userID, postID, liked) => {
  try {
    let docToLike = doc(likeRef, `${userID}_${postID}`);
    if (liked) {
      deleteDoc(docToLike);
    } else {
      setDoc(docToLike, { userID, postID });
    }
  } catch (err) {
    console.log(err);
  }
};

export const getLikesByUser = (userID, postID, setLiked, setLikesCount) => {
  try {
    let likeQuery = query(likeRef, where("postID", "==", postID));

    onSnapshot(likeQuery, (response) => {
      let likes = response.docs.map((doc) => doc.data());
      let likesCount = likes?.length;

      const isLiked = likes.some((like) => like.userID === userID);

      setLikesCount(likesCount);
      setLiked(isLiked);
    });
  } catch (err) {
    console.log(err);
  }
};


export const postComment = (postID, comment, timeStamp, name, userID) => {
  try {
    addDoc(commentsRef, {
      postID,
      comment,
      timeStamp,
      name,
      userID,
    });
  } catch (err) {
    console.log(err);
  }
};

export const getComments = (postId, setComments) => {
  try {
    let singlePostQuery = query(commentsRef, where("postID", "==", postId));

    onSnapshot(singlePostQuery, (response) => {
      const comments = response.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data(),
        };
      });

      setComments(comments);
    });
  } catch (err) {
    console.log(err);
  }
};

export const updatePost = (id, status, postImage) => {
  let docToUpdate = doc(postRef, id);

  try {
    updateDoc(docToUpdate, { status, postImage });
    toast.success("Post has been updated!")
  }
  catch (err) {
    console.log(err);
  }
};

export const deletePost = (id) => {
  let docToDelete = doc(postRef, id);

  try {
    deleteDoc(docToDelete);
    toast.success("Post has been deleted!");
  }
  catch (err) {
    console.log(err);
  }
};

export const addConnection = (userID, targetID) => {
  try {
    let connectionToAdd = doc(connectionRef, `${userID}_${targetID}`);
    setDoc(connectionToAdd, { userID, targetID });
    toast.success("Connection Added!");
  } catch (err) {
    console.log(err);
  }
};

export const deleteConnection = async (userID, targetID) => {
  try {
    let connectionToDelete = doc(connectionRef, `${userID}_${targetID}`);
    await deleteDoc(connectionToDelete);
    toast.success("Connection Deleted!");
  } catch (err) {
    console.log(err);
    toast.error("Failed to delete connection!");
  }
};

export const getConnections = (userID, targetID, setIsConnected) => {
  try {
    let connectionsQuery = query(connectionRef, where("targetID", "==", targetID));

    onSnapshot(connectionsQuery, (response) => {
      let connections = response.docs.map((doc) => doc.data());

      const isConnected = connections.some((connection) => connection.userID === userID);
      setIsConnected(isConnected);

    });
  } catch (err) {
    console.log(err);
  }
};

export const getAllConnectedUsers = async (currentUser, setConnectedUsers) => {
  try {
    if (!currentUser?.id) return;

    const connectionRef = collection(firestore, "connections");

    const followersQuery = query(connectionRef, where("targetID", "==", currentUser.id));
    const followingQuery = query(connectionRef, where("userID", "==", currentUser.id));

    const connectedUsers = new Map();

    const followersSnapshot = await getDocs(followersQuery);
    for (const docSnap of followersSnapshot.docs) {
      const userID = docSnap.data().userID;
      connectedUsers.set(userID, { id: userID });
    }

    const followingSnapshot = await getDocs(followingQuery);
    for (const docSnap of followingSnapshot.docs) {
      const targetID = docSnap.data().targetID;
      connectedUsers.set(targetID, { id: targetID });
    }

    // Convert Map to Array
    let usersArray = Array.from(connectedUsers.values());
    // Fetch last message and timestamp for each user
    await Promise.all(usersArray.map(async (user) => {
      const chatID = currentUser.id < user.id ? `${currentUser.id}_${user.id}` : `${user.id}_${currentUser.id}`
      const chatRef = doc(firestore, "chats", chatID);
      const chatSnap = await getDoc(chatRef);
      const userRef = doc(firestore, "users", user.id);
      const userSnap = await getDoc(userRef);
      const userData = userSnap.data();
      user.name = userData.name;
      user.imageLink = userData.imageLink;
      if (chatSnap.exists()) {
        const chatData = chatSnap.data();
        user.lastMessage = chatData.lastMessage || "";
        user.timestamp = chatData.timestamp || null;
      } else {
        user.lastMessage = "";
        user.timestamp = null;
      }
    }));

    // Sort by timestamp (move users without messages to the end)
    usersArray.sort((a, b) => {
      if (!a.timestamp) return 1;
      if (!b.timestamp) return -1;
      return b.timestamp.toMillis() - a.timestamp.toMillis(); // Newest first
    });

    setConnectedUsers(usersArray);
  } catch (err) {
    console.log(err);
  }
};
