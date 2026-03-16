import { collection, doc, setDoc, addDoc, getDoc, getDocs, deleteDoc, deleteField, updateDoc } from "firebase/firestore"
import type { FinanceObject, SavingGoal, SavingGoalObject } from "~/types/finances"
import type { User, UserObject } from "~/types/user"

import { db } from "firebase/firebaseConfig"

/*
 *   NOTE: using doc.id, set the STATE in the app to be the id of the finance object grabbed from the database.
 *   this way we can store that and use it as a reference to do edits.
 * */

export const getUserFinances = async (uid: string, type: string) => {
  const docSnap = await getDocs(collection(db, `finances/${uid}/${type}`))
  const results = [] as FinanceObject[]
  docSnap.forEach((doc) => {
    const data = {...doc.data(), uid: doc.id } as FinanceObject
    results.push(data)
  })
  return results
}

//  TODO: implement get single finance item (so that I can call only a single finance, and plug that into the states holding the information instead of fetching (pretty much) everything)
//  Test This:
export const getUserFinance = async (uid: string, type: string, financeuid: string) => {
  const docSnap = await getDoc(doc(db, `finances/${uid}/${type}/${financeuid}`))
  return docSnap.data()
}

export const addFinance = async (uid: string, type: string, data: FinanceObject) => {
  try {
    const docRef = doc(collection(db, `finances/${uid}/${type}`))
    await setDoc(docRef, {
        uid: docRef.id,
        name: data.name,
        type: data.type,
        date: data.date,
        frequency: data.frequency,
        amount: data.amount,
        notes: data.notes,
      }
    )
    console.log("Document writtern with ID: ", docRef.id)
    return docRef.id
  } catch(error) {
    console.error("Error adding document: ", error)
  }
}

export const updateFinance = async (uid: string, type: string, document: string, data: FinanceObject) => {
  try {
    await setDoc(doc(db, `finances/${uid}/${type}`, document), {
      name: data.name,
      type: data.type,
      frequency: data.frequency,
      date: data.date,
      amount: data.amount,
      notes: data.notes,
    })
  } catch(error) {
    console.error("Error updating document: ", error)
  }
}

export const removeFinance = async (uid: string, type: string, document: string) => {
  try {
    const docRef = doc(db, `finances/${uid}/${type}`, document)
    await updateDoc(docRef, {
      uid: deleteField(),
      name: deleteField(),
      type: deleteField(),
      frequency: deleteField(),
      date: deleteField(),
      amount: deleteField(),
      notes: deleteField(),
    })
    await deleteDoc(doc(db, `finances/${uid}/${type}`, document))
    return docRef.id
  } catch(error) {
    console.error("Error removing document: ", error)
  }
}

export const addUserSettings = async (uid: string, data: User): Promise<string> => {
  try {
    const docRef = doc(collection(db, `finances/${uid}/settings`))
    await setDoc(docRef, {...data, id: docRef.id})
    console.log(docRef)
    return docRef.id
  } catch (error) {
    console.error("Error removing document: ", error)
    return "error"
  }
}

export const updateUserSettings = async (uid: string, document: string, data: User) => {
  try {
    await setDoc(doc(db, `finances/${uid}/settings`, document), data)
  } catch (error) {
    console.error("Error removing document: ", error)
  }
}

export const getUserSettings = async (uid: string): Promise<User | UserObject> => {
  try {
    const docSnap = await getDocs(collection(db, `finances/${uid}/settings/`))
    let results = {} as UserObject
    docSnap.forEach((doc) => {
      results = {...doc.data(), id: doc.id} as User
    })
    return results
  } catch (error) {
    console.error("Error removing document: ", error)
    return {} as User
  }
}

export const getUserSavingGoals = async (uid: string): Promise<SavingGoal[]> => {
  try {
    const docSnap = await getDocs(collection(db, `finances/${uid}/savinggoals/`))
    let results = [] as SavingGoal[]
    docSnap.forEach((doc) => {
      const data = {...doc.data(), id: doc.id} as SavingGoal
      results.push(data)
    })
    return results
  } catch (error) {
    console.error("Error getting documents: ", error)
    return []
  }
}

export const addUserSavingGoal = async (uid: string, data: SavingGoalObject): Promise<string> => {
  try {
    const docRef = doc(collection(db, `finances/${uid}/savinggoals`))
    await setDoc(docRef, {...data, id: docRef.id})
    console.log(docRef)
    return docRef.id
  } catch (error) {
    console.error("Error adding document: ", error)
    return "error"
  }
}

export const updateUserSavingGoal = async (uid: string, document: string, data: SavingGoalObject) => {
  try {
    await setDoc(doc(db, `finances/${uid}/savinggoals`, document), data)
  } catch (error) {
    console.error("Error updating document: ", error)
  }
}

export const deleteUserSavingGoal = async (uid: string, document: string) => {
  try {
    const docRef = doc(db, `finances/${uid}/savinggoals`, document)
    await updateDoc(docRef, {
      id: deleteField(),
      type: deleteField(),
      frequency: deleteField(),
      startDate: deleteField(),
      endDate: deleteField(),
      amount: deleteField(),
      adding: deleteField(),
      target: deleteField(),
    })
    await deleteDoc(doc(db, `finances/${uid}/savinggoals`, document))
    return docRef.id
  } catch (error) {
    console.error("Error adding document: ", error)
  }
}
