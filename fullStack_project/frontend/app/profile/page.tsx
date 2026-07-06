"use client"

import { useAuth } from "@/context/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Phone, Calendar, Loader2, Edit3, Save, X, Check } from "lucide-react"
import { useState, useEffect } from "react"
import { authApi } from "@/lib/api"
import { Footer } from "@/components/footer"

export default function ProfilePage() {
    const { user, updateUser } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [fullName, setFullName] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)

    // Sync state when user loads
    useEffect(() => {
        if (user) {
            setFullName(user.full_name || "")
            setPhoneNumber(user.phone_number || "")
        }
    }, [user])

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-8 mt-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Please log in to view your profile</h1>
            </div>
        )
    }

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError("")
        setSuccess(false)

        try {
            await authApi.updateProfile({
                full_name: fullName,
                phone_number: phoneNumber
            })
            // Update context state
            updateUser({
                full_name: fullName,
                phone_number: phoneNumber
            })
            setSuccess(true)
            setIsEditing(false)
            setTimeout(() => setSuccess(false), 3000)
        } catch (err: any) {
            setError(err.message || "Failed to update profile")
        } finally {
            setSaving(false)
        }
    }

    const joinDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

    return (
        <div className="min-h-screen bg-background flex flex-col justify-between">
            <div className="container mx-auto px-4 py-8 mt-20 max-w-2xl flex-grow">
                <h1 className="text-3xl font-bold mb-8 text-foreground">My Profile</h1>

                <Card className="bg-[#111827] border-white/10 text-[#E5E7EB] shadow-xl">
                    <CardHeader className="flex flex-row items-center gap-4 border-b border-white/10 pb-6">
                        <div className="w-20 h-20 rounded-full bg-[#2563EB] flex items-center justify-center text-3xl font-bold text-white shadow-md">
                            {(fullName || user.email || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <CardTitle className="text-2xl">{user.full_name || "User"}</CardTitle>
                            <p className="text-gray-400">{user.email}</p>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                        {error && (
                            <div className="mb-4 p-3 bg-red-900/20 text-red-500 rounded-md border border-red-900/50 text-sm">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="mb-4 p-3 bg-green-900/20 text-green-400 rounded-md border border-green-900/50 text-sm flex items-center gap-2">
                                <Check className="w-4 h-4" /> Profile updated successfully!
                            </div>
                        )}

                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid gap-6">
                                {/* Name Field */}
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                                        <User className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="flex-grow">
                                        <label className="text-xs text-gray-400 block mb-1">Full Name</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                required
                                                className="w-full bg-gray-800 border border-white/10 rounded px-3 py-1.5 text-[#E5E7EB] focus:outline-none focus:border-blue-500"
                                            />
                                        ) : (
                                            <p className="font-medium text-lg">{user.full_name || "Not set"}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Email Field (ReadOnly) */}
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="flex-grow">
                                        <label className="text-xs text-gray-400 block mb-1">Email Address</label>
                                        <p className="font-medium text-lg text-gray-400">{user.email}</p>
                                    </div>
                                </div>

                                {/* Phone Field */}
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="flex-grow">
                                        <label className="text-xs text-gray-400 block mb-1">Phone Number</label>
                                        {isEditing ? (
                                            <input
                                                type="tel"
                                                value={phoneNumber}
                                                onChange={(e) => setPhoneNumber(e.target.value)}
                                                className="w-full bg-gray-800 border border-white/10 rounded px-3 py-1.5 text-[#E5E7EB] focus:outline-none focus:border-blue-500"
                                                placeholder="e.g. +91 98765 43210"
                                            />
                                        ) : (
                                            <p className="font-medium text-lg">{user.phone_number || "Not set"}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Join Date */}
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                                        <Calendar className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="flex-grow">
                                        <label className="text-xs text-gray-400 block mb-1">Member Since</label>
                                        <p className="font-medium text-lg text-gray-400">{joinDate}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Actions Footer */}
                            <div className="pt-6 border-t border-white/10 flex justify-end gap-3">
                                {isEditing ? (
                                    <>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setIsEditing(false)
                                                setFullName(user.full_name || "")
                                                setPhoneNumber(user.phone_number || "")
                                            }}
                                            className="border-white/10 text-gray-400 hover:bg-white/5"
                                        >
                                            <X className="w-4 h-4 mr-2" /> Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={saving}
                                            className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold"
                                        >
                                            {saving ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                                                </>
                                            ) : (
                                                <>
                                                    <Save className="w-4 h-4 mr-2" /> Save Changes
                                                </>
                                            )}
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        type="button"
                                        onClick={() => setIsEditing(true)}
                                        variant="outline"
                                        className="border-blue-600 text-blue-400 hover:bg-blue-600/10"
                                    >
                                        <Edit3 className="w-4 h-4 mr-2" /> Edit Profile
                                    </Button>
                                )}
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
            <Footer />
        </div>
    )
}
