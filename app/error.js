'use client'

import Link from "next/link"

export default function Error({ reset }) {
    return (
        <div className="page-container">
            <h3>Something went wrong :(</h3>
            <div>
                <button onClick={reset}>Reset</button>
                <Link href={'/'}>
                    <button>Home</button>
                </Link>
            </div>
        </div>
    )
}