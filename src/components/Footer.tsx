'use client'
import React from 'react'

export default function Footer({ personal }: { personal: any }) {
    return (
        <footer className="footer">
            <div className="container">
                <div className="text-center">
                    <p>&copy; 2025 {personal?.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
