import React, { useState, useRef } from 'react';
import ConfirmModal from './ConfirmModal';
import SuccessPopup from './SuccessPopup';
import NotificationBar from './NotificationBar';


const initialForm = {
firstName: '',
lastName: '',
gender: '',
dob: '',
address: '',
email: '',
phone: '',
parentName: '',
emergencyNumber: '',
employeeId: '',
joiningDate: '',
employeeType: '',
jobDescription: '',
profilePhoto: null,
bankName: '',
accountNumber: '',
branchName: '',
ifscCode: '',
};


function validateEmail(email) {
const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
return re.test(String(email).toLowerCase());
}


function validatePhoneNumber(phone) {
return /^\d{10}$/.test(phone);
}


export default function StaffForm() {
const [form, setForm] = useState(initialForm);
const [errors, setErrors] = useState({});
const [photoPreview, setPhotoPreview] = useState(null);
const [showConfirm, setShowConfirm] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);
const [notification, setNotification] = useState(null);


const requiredIds = [
'firstName','lastName','gender','dob','address',
'email','phone','parentName','emergencyNumber',
'employeeId','joiningDate','employeeType','jobDescription',
'bankName','accountNumber','branchName','ifscCode'
];


const handleChange = (key, value) => {
setForm(prev => ({ ...prev, [key]: value }));
setErrors(prev => ({ ...prev, [key]: undefined }));
};


const handleFile = (file) => {
if (!file) { setForm(prev => ({...prev, profilePhoto: null})); setPhotoPreview(null); return; }
setForm(prev => ({ ...prev, profilePhoto: file }));
const reader = new FileReader();
reader.onload = (e) => setPhotoPreview(e.target.result);
reader.readAsDataURL(file);
};


const sanitizePhone = (val) => val.replace(/\D/g, '').slice(0,10);


const validateField = (id, value) => {
if (requiredIds.includes(id) && (!value || String(value).trim() === '')) return 'This field is required.';
if (id === 'email' && value && !validateEmail(value)) return 'Please enter a valid email address.';
}}