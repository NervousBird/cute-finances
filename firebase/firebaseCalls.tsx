import { getFirestore, collection, doc, query, setDoc, addDoc, getDoc, getDocs, updateDoc, Timestamp } from "firebase/firestore"
import { db } from "firebase/firebaseConfig"

// move all this to another file

export const getIncome = async () => {
  const docRef = doc(db, "incomes", "test")
  const docSnap = await getDoc(docRef)
  if(docSnap.exists()) {
    return docSnap.data()
  }

}

export const getIncomes = async () => {
  const docSnap = await getDocs(collection(db, "incomes"))
  docSnap.forEach((doc) => {
    console.log(doc.data())
  })
}

export const uploadIncome = async (newName: string) => {
  const docRef = doc(db, "incomes", "test")
  let result = await updateDoc(docRef, {
    name: newName
  })
}

// replace "incomes" with the user uuid or something unique to them
// can have several layers of collection (uuid/incomes/income/data)

// uuid or email??
export const getUserIncomes = async (uuid: string) => {
  const docSnap = await getDocs(collection(db, `finances/${uuid}/incomes`))
  const results = []
  docSnap.forEach((doc) => {
    // need to make sure the objects on the front end HAVE THE ID
    const data = {...doc.data(), id: doc.id }
    results.push(data)
  })
  return results
}

export const addIncome = async (uid: string) => {
  try {
    const docRef = await addDoc(collection(db, `finances/${uid}/incomes`), {
      name: "test",
      amount: 0,
      other: "thingy",
    })
    console.log("Document writtern with ID: ", docRef.id)
    console.log(docRef)
  } catch(error) {
    console.error("Error adding document: ", error)
  }
}
