import React from 'react'

function log() {
    return (
        <div>
            <h1 style={{ color: 'red' }}> Please Login</h1>
            <button className='btn btn-primary' onClick={click}>Login</button>
        </div>
    )
}

export default log
