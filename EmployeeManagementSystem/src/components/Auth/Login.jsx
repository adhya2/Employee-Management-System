import React, {useState} from 'react'

const login = () => {
  //two way binding
  //useState snippet
  const[email,setEmail] = useState('');
  const[password,setPassword] = useState('');
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("form submitted");
    console.log(email,password);
    setEmail('');
    setPassword('');
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 rounded-xl p-20'>
            <form onSubmit = {(e) =>{
              submitHandler(e);
              }}
              className='flex flex-col items-center justify-center'>
                <input 
                value = {email}
                onChange = {(e) => {
                  setEmail(e.target.value);
                }}
                required 
                className='border-2 border-emerald-600  py-3 px-5 rounded-full outline-none bg-transparent text-xl placeholder:text-gray-400' 
                type="email" 
                placeholder='Enter your email' />

                <input 
                value = {password}
                onChange = {(e) => {
                  setPassword(e.target.value);
                }}
                required 
                className='border-2 border-emerald-600 py-3 px-5 rounded-full outline-none bg-transparent text-xl mt-3 placeholder:text-gray-400' 
                type="password" 
                placeholder='Enter your password' />

                <button className='mt-5 border-0 bg-emerald-600 py-3 px-5  rounded-full text-white outline-none text-xl placeholder:text-white'>Log in</button>
            </form>
        </div> 
    </div>
  )
}

export default login