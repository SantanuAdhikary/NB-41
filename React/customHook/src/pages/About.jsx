import React, { useState } from 'react'

const About = () => {

  let [activeIndex,setActiveIndex] = useState(-1)

  const reactQuestions = [
  {
    question: "What is React?",
    answer:
      "React is a JavaScript library used for building user interfaces. It allows developers to create reusable UI components and efficiently update the DOM using a virtual DOM."
  },
  {
    question: "What are components in React?",
    answer:
      "Components are independent and reusable pieces of UI. They can be functional or class-based components and help split the UI into smaller, manageable parts."
  },
  {
    question: "What is JSX?",
    answer:
      "JSX stands for JavaScript XML. It allows us to write HTML-like syntax inside JavaScript, making it easier to describe the UI in React."
  },
  {
    question: "What is the Virtual DOM?",
    answer:
      "The Virtual DOM is a lightweight representation of the real DOM. React uses it to identify changes and efficiently update only the necessary parts of the actual DOM."
  },
  {
    question: "What is the difference between props and state?",
    answer:
      "Props are read-only values passed from a parent component to a child component. State is data managed within a component that can change over time and trigger re-rendering."
  },
  {
    question: "What are React Hooks?",
    answer:
      "Hooks are functions that allow functional components to use React features such as state and lifecycle behavior. Common hooks include useState, useEffect, useContext, and useRef."
  },
  {
    question: "What is useState in React?",
    answer:
      "useState is a React Hook that allows functional components to manage state. It returns the current state value and a function to update that value."
  },
  {
    question: "What is useEffect in React?",
    answer:
      "useEffect is a React Hook used to perform side effects such as API calls, subscriptions, and manually interacting with external systems. It can also return a cleanup function."
  },
  {
    question: "What is the purpose of keys in React?",
    answer:
      "Keys help React identify which elements have changed, been added, or removed in a list. They should be unique among sibling elements to support efficient reconciliation."
  },
  {
    question: "What is conditional rendering in React?",
    answer:
      "Conditional rendering means displaying different UI elements based on a condition. React supports conditional rendering using if statements, ternary operators, and logical AND operators."
  },
  {
    question: "What is prop drilling?",
    answer:
      "Prop drilling is the process of passing data through multiple levels of components to reach a deeply nested child component. Context API or state management libraries can help avoid it."
  },
  {
    question: "What is React Context API?",
    answer:
      "Context API allows components to share data without passing props manually through every level of the component tree. It is commonly used for themes, authentication, and global settings."
  },
  {
    question: "What is the difference between useMemo and useCallback?",
    answer:
      "useMemo memoizes the result of a calculation, whereas useCallback memoizes a function reference. Both help optimize performance when used appropriately."
  },
  {
    question: "What is useRef in React?",
    answer:
      "useRef is a React Hook that stores a mutable value that persists between renders without triggering a re-render when updated. It is also commonly used to access DOM elements."
  },
  {
    question: "What is React Router?",
    answer:
      "React Router is a library used for handling navigation and routing in React applications. It allows users to navigate between different pages without a full browser reload."
  },
  {
    question: "What is the difference between controlled and uncontrolled components?",
    answer:
      "Controlled components manage form input values using React state, while uncontrolled components manage their values through the DOM and are commonly accessed using refs."
  },
  {
    question: "What is React Fragment?",
    answer:
      "React Fragment allows you to group multiple elements without adding an extra DOM node. It can be written as <React.Fragment> or using the shorthand <> syntax."
  },
  {
    question: "What is the purpose of React.memo?",
    answer:
      "React.memo is a higher-order component that memoizes a functional component and skips re-rendering when its props have not changed according to its comparison."
  },
  {
    question: "What is reconciliation in React?",
    answer:
      "Reconciliation is the process React uses to compare the previous and new element trees and determine the minimum changes required to update the UI."
  },
  {
    question: "What is the difference between useEffect and useLayoutEffect?",
    answer:
      "useEffect runs after the browser paints the updated UI, while useLayoutEffect runs synchronously after DOM mutations but before the browser paints. useLayoutEffect is useful when DOM measurements or visual updates must happen before painting."
  }
];

let handleClick =(index)=>{
  setActiveIndex( index == activeIndex ? -1 : index)
}
  return (
    <div className='accordion'>

      {
         reactQuestions.map((ele , index)=>{ 
            return <section key={index}>
                   
                   <h1 onClick={()=>handleClick(index)}> {ele.question} 

                        <p className='icon'> {activeIndex == index ? "-" : "+"} </p>
                   </h1>
                  {
                    activeIndex == index &&   <p className='ans'>{ele.answer}</p>
                  }
            </section>
         })
      }

    </div>
  )
}

export default About