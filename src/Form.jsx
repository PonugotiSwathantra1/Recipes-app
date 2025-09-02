import React from 'react'

function Form() {
  return (
    <div class="container mt-5">
        <form class="needs validation" no validate>
            <div class="mb-3">
                <label htmlFor="username" class="form-label">Username:</label>
                <input type="text" class="form-required" id="username" required/>
               

                 </div>

                 <div class="mb-3">
                    <label htmlFor="email" class="form-label">Email Address:</label>
                    <input type="text" class="form-required"  id="email"/>
                    <div class="invalid-feedback">Please enter a valid email</div>
                    <div class="valid-feedback">You are welcome</div> 
                 </div>

                 <div class="mb-3">
                    <label htmlFor="phone" class="form-label">Phone Number:</label>
                    <input type="text" class="form-required" id="phone"/>
                 </div>

                 <div class="mb-3">
                    <label htmlFor="passwod" class="form-label">Password:</label>
                    <input type="text" class="form-required" id="passwword" />
                 </div>

                 <div>
                 <button classname="btn-primary" >Submit</button>
                 
                 <button classname="btn-primary" >Cancel</button>
                 <button classname="btn-primary" >dont ask</button>

 </div>
  </form>
   </div>
    
    
  )
}

export default Form