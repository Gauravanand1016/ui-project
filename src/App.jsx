import React from 'react'
import Section1 from "./components/Section1/Section1"
import Section2 from "./components/Section2/Section2"

const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1571365689578-618663443bd7?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Prime customers,that have access to bank credit and are satisfied with the current product',
      color:'royalblue',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661590863910-69abf33b8f3f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Customers who actively use digital banking services and maintain a strong financial profile.',
      color:'lightseaGreen',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1752856408620-2e6fc6ac072f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Customers from near-prime and sub-prime segments with no access to bank credit',
      color:'orange',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1733348137479-2e726d326d9b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Users seeking personalized banking experiences with secure and seamless online transactions.',
      color:'pink',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Tech-savvy customers interested in fast, secure, and user-friendly mobile banking experiences.',
      color:'black',
      tag:'Average'
    }
   
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
