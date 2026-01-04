import {db} from '../config/firebase-config'
import {collection, addDoc, serverTimestamp} from 'firebase/firestore'
import { useGetUserInfo } from './useGetUserInfo'

export const useAddTransaction = () => {

    const transactionCollectionRef = collection(db, 'transactions')


    const {userID} = useGetUserInfo()

    const addTransaction = async ({
        description, transactionAmount, transactionType
    }) => {
        try {
            await addDoc(transactionCollectionRef, {
                userID,
                description,
                transactionAmount,
                transactionType,
                createdAt: serverTimestamp()
            
            })
        }
        catch(err) {
            console.error(err)
        }
    }


    return {addTransaction}
}