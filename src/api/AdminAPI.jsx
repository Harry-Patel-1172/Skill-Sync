import {
    getFirestore,
    collection,
    getDocs,
    doc,
    deleteDoc,
    query,
    where,
    updateDoc,
    addDoc,
    serverTimestamp,
    getDoc,
    writeBatch
} from 'firebase/firestore';

const db = getFirestore();

export const fetchPosts = async () => {
    const postsCollection = collection(db, 'posts');
    const postsSnapshot = await getDocs(postsCollection);
    return postsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
};

// Fetch a single post by ID
export const fetchPostById = async (postId) => {
    const postDoc = await getDoc(doc(db, 'posts', postId));
    if (postDoc.exists()) {
        return {
            id: postDoc.id,
            ...postDoc.data()
        };
    }
    return null;
};

// Create a new post
export const createPost = async (postData) => {
    const postsCollection = collection(db, 'posts');
    const newPost = {
        ...postData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    };

    const docRef = await addDoc(postsCollection, newPost);
    return {
        id: docRef.id,
        ...newPost
    };
};

// Update a post
export const updatePost = async (postId, postData) => {
    const postRef = doc(db, 'posts', postId);
    const updatedData = {
        ...postData,
        updatedAt: serverTimestamp()
    };

    await updateDoc(postRef, updatedData);
    return {
        id: postId,
        ...updatedData
    };
};

// Delete a post and its comments
export const deletePost = async (postId) => {
    // First delete all comments associated with this post
    const commentsQuery = query(
        collection(db, "comments"),
        where("postId", "==", postId)
    );
    const commentsSnapshot = await getDocs(commentsQuery);

    const deletePromises = commentsSnapshot.docs.map(commentDoc =>
        deleteDoc(doc(db, "comments", commentDoc.id))
    );

    await Promise.all(deletePromises);

    // Then delete the post itself
    await deleteDoc(doc(db, "posts", postId));

    return true;
};

// Approve a comment
export const approveComment = async (commentId) => {
    const commentRef = doc(db, 'comments', commentId);
    await updateDoc(commentRef, {
        approved: true,
        updatedAt: serverTimestamp(),
    });
};

// Delete a comment
export const deleteComment = async (commentId) => {
    const commentRef = doc(db, 'comments', commentId);
    await deleteDoc(commentRef);
};

// Fetch a single comment by ID
export const fetchCommentById = async (commentId) => {
    const commentRef = doc(db, 'comments', commentId);
    const commentSnapshot = await getDoc(commentRef);
    if (commentSnapshot.exists()) {
        return { id: commentSnapshot.id, ...commentSnapshot.data() };
    } else {
        throw new Error('Comment not found');
    }
};

// Update a comment
export const updateComment = async (commentId, updatedData) => {
    const commentRef = doc(db, 'comments', commentId);
    await updateDoc(commentRef, {
        ...updatedData,
        updatedAt: serverTimestamp(),
    });
};

// Create a new comment
export const createComment = async (commentId, commentData) => {
    const commentRef = doc(db, 'comments', commentId);
    await setDoc(commentRef, {
        ...commentData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
};

// Fetch all comments
export const fetchAllComments = async () => {
    try {
        const commentsRef = collection(db, "comments");
        const querySnapshot = await getDocs(commentsRef);

        const comments = await Promise.all(
            querySnapshot.docs.map(async (commentDoc) => {
                const commentData = commentDoc.data();
                const postId = commentData.postID;

                // Fetch post image using postId
                let postImage = null;
                let postStatus = null;
                if (postId) {
                    const postRef = doc(db, "posts", postId);
                    const postSnapshot = await getDoc(postRef);
                    postImage = postSnapshot.exists() ? postSnapshot.data().postImage : null;
                    postStatus = postSnapshot.exists() ? postSnapshot.data().status : null;
                }

                // Return comment with postImage
                return {
                    id: commentDoc.id,
                    ...commentData,
                    postImage,
                    postStatus,
                };
            })
        );

        return comments;
    } catch (error) {
        console.error("Error fetching comments with post image:", error);
        return [];
    }
};


export const deleteUser = async (userId) => {
    try {
        const userRef = doc(db, "users", userId);
        await deleteDoc(userRef);
        console.log(`User with ID ${userId} deleted successfully.`);
    } catch (error) {
        console.error("Error deleting user:", error);
        throw new Error("Failed to delete user.");
    }
};

export const fetchUsers = async () => {
    try {
        const usersRef = collection(db, "users");
        const usersSnapshot = await getDocs(usersRef);

        const users = usersSnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return users;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw new Error("Failed to fetch users.");
    }
};


export const updateUserRole = async (userId, newRole) => {
    try {
        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, { role: newRole });
        console.log(`User role updated to ${newRole}`);
    } catch (error) {
        console.error("Error updating user role:", error);
        throw new Error("Failed to update user role.");
    }
};

export const getUserRole = async (userId) => {
    try {
        const userRef = doc(db, "users", userId);
        const userSnapshot = await getDoc(userRef);

        if (userSnapshot.exists()) {
            return userSnapshot.data().role;
        } else {
            throw new Error("User not found.");
        }
    } catch (error) {
        console.error("Error fetching user role:", error);
        throw new Error("Failed to fetch user role.");
    }
};

export const signOutUser = async () => {
    try {
        await signOut(auth);
        console.log("User signed out successfully.");
    } catch (error) {
        console.error("Error signing out:", error);
        throw new Error("Failed to sign out.");
    }
};

export const deleteUserContent = async (userId) => {
    try {
        const batch = writeBatch(db);
        let count = 0;

        // Collections to delete from
        const collections = ['posts', 'comments', 'connections'];

        for (const col of collections) {
            const q = query(collection(db, col), where("userID", "==", userId));
            const snapshot = await getDocs(q);

            snapshot.forEach((doc) => {
                batch.delete(doc.ref);
                count++;
            });
        }

        // Delete connections where user is a target
        const targetQ = query(collection(db, "connections"), where("targetId", "==", userId));
        const targetSnapshot = await getDocs(targetQ);

        targetSnapshot.forEach((doc) => {
            batch.delete(doc.ref);
            count++;
        });

        // Commit batch deletion
        await batch.commit();

        console.log(`Successfully deleted ${count} items related to user ${userId}`);
        return true;
    } catch (error) {
        console.error("Error deleting user content: ", error);
        throw error;
    }
};