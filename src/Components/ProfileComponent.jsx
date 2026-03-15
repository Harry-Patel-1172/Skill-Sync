import React from 'react';
import ProfileCard from './common/ProfileCard/ProfileCard';
export default function ProfileComponent({ currentUser }) {
  return (
    <ProfileCard currentUser={currentUser} />
  )
}
