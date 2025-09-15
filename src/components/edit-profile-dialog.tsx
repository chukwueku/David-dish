
'use client';

import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Loader2, Camera } from 'lucide-react';
import { AppUser } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { uploadProfilePicture, updateUserProfile } from '@/services/user';

interface EditProfileDialogProps {
    user: AppUser;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onUpdate: () => void;
}

export function EditProfileDialog({ user, open, onOpenChange, onUpdate }: EditProfileDialogProps) {
    const [name, setName] = useState(user?.name ?? '');
    const [username, setUsername] = useState(user?.username ?? '');
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };
    
    const handleSaveChanges = async () => {
        if (!user) return;
        setIsLoading(true);

        try {
            let photoURL = user.photoURL;
            if (selectedFile) {
                photoURL = await uploadProfilePicture(user.uid, selectedFile);
            }
            
            await updateUserProfile(user.uid, {
                name,
                username,
                photoURL: photoURL ?? undefined,
            });

            toast({
                title: 'Profile Updated',
                description: 'Your profile has been successfully updated.',
            });
            onUpdate();
            onOpenChange(false);

        } catch (error) {
            console.error("Failed to update profile:", error);
            toast({
                variant: 'destructive',
                title: 'Update Failed',
                description: 'There was an error updating your profile.',
            });
        } finally {
            setIsLoading(false);
        }
    }

    if (!user) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="flex justify-center">
                        <div className="relative group">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={previewImage || user.photoURL || `https://picsum.photos/seed/${user.uid}/100`} alt={user.name ?? ''} />
                                <AvatarFallback>{user.name?.charAt(0) ?? 'U'}</AvatarFallback>
                            </Avatar>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Camera className="h-6 w-6 text-white" />
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                accept="image/png, image/jpeg"
                                className="hidden"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSaveChanges} disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
