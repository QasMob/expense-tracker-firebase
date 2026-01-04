import { useState } from "react";
import { useAddTransaction } from "../../hooks/useAddTransaction"
import { useGetTransactions } from "../../hooks/useGetTransactions";
import { useGetUserInfo } from "../../hooks/useGetUserInfo";
import './styles.css'
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase-config";
import { useNavigate } from "react-router";

export const ExpenseTracker = () => {

    const {addTransaction} = useAddTransaction()
    const {transactions, transactionsTotal} = useGetTransactions()
    const {name, profilePhoto} = useGetUserInfo()

    const navigate = useNavigate()

    const [description, setDescription] = useState("");
    const [transactionAmount, setTransactionAmount] = useState(0);
    const [transactionType, setTransactionType] = useState("expense");

    const onSubmit = async(e) => {
        e.preventDefault()
        try {
            addTransaction({description, transactionAmount, transactionType})
        }
        catch (err) {
            console.error(err.message)
        }
    }

    const signUserOut = async () => {
        try {
            await signOut(auth)
            localStorage.clear()
            navigate('/')
        }
        catch (err) {
            console.error(err)
        }
    }

    return (
    <>
    <div className="epxense-tracker">
        
        <div className="container">
            <h1>{name}'s Expense Tracker</h1>
            <div className="balance">
                <h3>Your Balance</h3>
                {transactionsTotal.balance >= 0 ? <h2>${transactionsTotal.balance}</h2> : <h2 style={{color: 'red'}}> -${transactionsTotal.balance *-1}</h2>}
            </div>
            <div className="summary">
                <div className="income">
                    <h4>Income</h4>
                    <p>${transactionsTotal.income}</p>
                </div>
                <div className="expenses">
                    <h4>Expenses</h4>
                    <p>${transactionsTotal.expenses}</p>
                </div>
            </div>
            <form className="add-transaction" onSubmit={onSubmit}>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
                <input type="number" value={transactionAmount} onChange={(e) => setTransactionAmount(e.target.value)} placeholder="Amount" required />
                <input type="radio"
                checked={transactionType === 'expense'}
                onChange={(e) => setTransactionType(e.target.value)}
                id="expense" value='expense' />
                <label htmlFor="expense">Expense</label>
                <input type="radio" id="income" value='income'
                onChange={(e) => setTransactionType(e.target.value)}
                checked={transactionType === 'income'}
                />
                <label htmlFor="income">Income</label>

                <button type="submit">Add Transaction</button>
            </form>
        </div>
        {profilePhoto && 
        <div className="profile">
            <img src={profilePhoto} className="profile-photo"/>
            <button className="sign-out-button" onClick={signUserOut}>
                Sign Out
            </button>
        
        </div>}
    </div>
    <div className="transactions">
        <h3>Transactions</h3>
        <ul>
            {transactions.map((transaction) => {
                const {description, transactionAmount, transactionType} = transaction

                return (
                 <li>
                    <h4>{description}</h4>
                    <p>${transactionAmount} · <label style={{color: transactionType === 'expense' ? 'red' : 'green'}}>{transactionType}</label> </p>
                </li>
                )
            })}
        </ul>
    </div>
    </>
    )
} 