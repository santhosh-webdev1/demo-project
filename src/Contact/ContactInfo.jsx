import React from 'react'

function ContactInfo() {
  return (
    <div className='context-info'>
        <div className='form'>
            <form action="">
                <table className='table'>
                    <tr>
                        <td>
                            <label htmlFor=""><b>Full Name</b></label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text" name="" id="" placeholder='Full Name' />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <label htmlFor=""><b>Email</b></label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="email" name="" id="" placeholder='Email Address' />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <label htmlFor=""><b>Phone</b></label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="number" name="" id="" placeholder='Phone Number' />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <label htmlFor=""><b>Message</b></label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <textarea placeholder='Say Message' />
                        </td>
                    </tr>
                    <button>Send Message</button>
                </table>
            </form>
        </div>
        <div className='contact-details'>
            <h5 style={{color:"black"}}>Contact Info</h5>
            <div>
                <b>Address</b>
                <p>07, Mountain View, San <br /> Francisco, California, USA</p>
            </div>
            <div>
                <b>Phone</b>
                <p style={{color:"red"}}>+1 232 3235 324</p>
            </div>
            <div>
                <b>Email Address</b>
                <p style={{color:'red'}}>youremail@domain.com</p>
            </div>

        </div>
    </div>
  )
}

export default ContactInfo