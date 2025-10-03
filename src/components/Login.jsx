// import React, { useState } from "react";
// import {
//     TextField,
//     RadioGroup,
//     FormControlLabel,
//     Radio,
//     Typography,
//     Paper, Box
// } from "@mui/material";
//
// export default function Login({ setUser }) {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [role, setRole] = useState("client");
//
//     const [errors, setErrors] = useState({
//         email: "",
//         password: ""
//     });
//
//     const handleLogin = (e) => {
//         e.preventDefault();
//
//         // validation
//         const newErrors = {
//             email: email
//                 ? /\S+@\S+\.\S+/.test(email)
//                     ? ""
//                     : "Email invalide"
//                 : "Email est requis",
//             password: password
//                 ? password.length >= 6
//                     ? ""
//                     : "Le mot de passe doit contenir au moins 6 caractères"
//                 : "Mot de passe est requis"
//         };
//
//         setErrors(newErrors);
//
//         if (Object.values(newErrors).some((err) => err !== "")) return;
//
//         // stockage simulé
//         const newUser = { email, role };
//         localStorage.setItem("agri_user", JSON.stringify(newUser));
//         setUser(newUser);
//
//         // redirection
//         if (role === "admin") {
//             window.location.href = "/admin";
//         } else {
//             window.location.href = "/podcasts";
//         }
//     };
//
//     return (
//         <div className="flex flex-col md:flex-row w-screen h-screen">
//             {/* Formulaire */}
//             <div className="w-full md:w-1/2 flex justify-center items-center h-1/2 md:h-full">
//                 <Paper
//                     elevation={6}
//                     className="p-6 max-w-sm w-full mx-auto mt-10 rounded-lg"
//                 >
//                     <Typography variant="h5" className="font-bold text-pink-700  text-center" mb={2}>
//                         Se connecter
//                     </Typography>
//
//                     <form onSubmit={handleLogin} className="space-y-4 items-center">
//                         {/* Email */}
//                         <TextField
//                             label="Email"
//                             type="email"
//                             fullWidth
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             error={!!errors.email}
//                             helperText={errors.email}
//                         />
//
//                         {/* Password */}
//                         <TextField
//                             label="Mot de passe"
//                             type="password"
//                             fullWidth
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             error={!!errors.password}
//                             helperText={errors.password}
//                         />
//
//                         {/* Role - radio */}
//                         <Typography variant="subtitle1" className="mt-2">
//                             Choisir ton rôle :
//                         </Typography>
//                         <RadioGroup
//                             row
//                             value={role}
//                             onChange={(e) => setRole(e.target.value)}
//                         >
//                             <FormControlLabel
//                                 value="client"
//                                 control={<Radio color="primary" />}
//                                 label="Client"
//                             />
//                             <FormControlLabel
//                                 value="admin"
//                                 control={<Radio color="secondary" />}
//                                 label="Admin"
//                             />
//                         </RadioGroup>
//
//                         {/* Bouton */}
//                         <Box display="flex" justifyContent="center" mt={2}>
//                             <button
//                                 type="submit"
//                                 className="bg-pink-700 text-white px-4 py-2 rounded hover:bg-pink-800"
//                             >
//                                 Connexion
//                             </button>
//                         </Box>
//                     </form>
//                 </Paper>
//             </div>
//
//             {/* Logo */}
//             <div className="w-full md:w-1/2 h-1/2 md:h-full flex justify-center items-center bg-pink-700">
//                 <img
//                     src="/fff.png"
//                     alt="logo"
//                     className="max-w-xs w-2/5 md:w-auto"
//                 />
//             </div>
//         </div>
//     );
// }
//


import React, { useState } from "react";
export default function Login({ setUser })
{
    const [role, setRole] = useState("client");

    const handleLogin = (e) => { e.preventDefault(); setUser({ role }); };
    return (
        <div className="flex flex-col md:flex-row w-screen h-screen">
            <div className="w-full md:w-1/2 flex justify-center items-center h-1/2 md:h-full ">
                <form onSubmit={handleLogin} className="bg-white p-10 rounded shadow-md max-w-sm mx-auto mt-10">
                    <h2 className="text-3xl text-pink-700 font-semibold mb-5">Se connecter</h2>
                    <select value={role} onChange={(e) => setRole(e.target.value)}
                            className="w-full border p-2 mb-4 rounded" >
                        <option value="client">Client</option>
                        <option value="admin">Admin</option>
                    </select>
                    <button type="submit" className="w-full bg-pink-700 text-white px-4 py-2 rounded hover:bg-pink-900" >
                        Connexion </button>
                </form> </div>
            <div className="w-full md:w-1/2 h-1/2 md:h-full flex justify-center items-center bg-pink-700">
                <img src="/fff.png" alt="logo" className="max-w-xs w-2/5 md:w-auto" />
            </div>
        </div>
    ); }





























//
// import React, { useState } from "react";
//
// export default function Login({ setUser }) {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [role, setRole] = useState("client");
//     const [errors, setErrors] = useState({
//         email: '',
//         password: ''
//     });
//
//     function validateEmail(email) {
//         // Validation simple d'email
//         return /\S+@\S+\.\S+/.test(email);
//     }
//
//     function handleSubmit(e) {
//         e.preventDefault();
//         const newErrors = {
//             email: email ? (validateEmail(email) ? '' : "Email invalide") : "L'email est requis",
//             password: password
//                 ? password.length >= 6
//                     ? ''
//                     : 'Le mot de passe doit contenir au moins 6 caractères'
//                 : 'Le mot de passe est requis'
//         };
//         setErrors(newErrors);
//         if (Object.values(newErrors).some(err => err !== '')) return;
//         setUser({ email, role });
//         localStorage.setItem('agri_user', JSON.stringify({ email, role }));
//         window.location.href = '/';
//     }
//
//     return (
//         <div className="flex flex-col md:flex-row w-screen h-screen">
//             <div className="w-full md:w-1/2 flex justify-center items-center h-1/2 md:h-full ">
//                 <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md max-w-sm mx-auto mt-10">
//                     <h2 className="text-lg font-bold mb-4">Se connecter</h2>
//                     <div className="mb-4">
//                         <label className="block mb-1">Email</label>
//                         <input
//                             type="email"
//                             value={email}
//                             onChange={e => setEmail(e.target.value)}
//                             className="w-full border p-2 rounded"
//                         />
//                         {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
//                     </div>
//                     <div className="mb-4">
//                         <label className="block mb-1">Mot de passe</label>
//                         <input
//                             type="password"
//                             value={password}
//                             onChange={e => setPassword(e.target.value)}
//                             className="w-full border p-2 rounded"
//                         />
//                         {errors.password && <div className="text-red-500 text-sm">{errors.password}</div>}
//                     </div>
//                     <div className="mb-4">
//                         <label className="block mb-1">Rôle</label>
//                         <div>
//                             <label className="mr-4">
//                                 <input
//                                     type="radio"
//                                     value="client"
//                                     checked={role === "client"}
//                                     onChange={e => setRole(e.target.value)}
//                                     className="mr-1"
//                                 />
//                                 Client
//                             </label>
//                             <label>
//                                 <input
//                                     type="radio"
//                                     value="admin"
//                                     checked={role === "admin"}
//                                     onChange={e => setRole(e.target.value)}
//                                     className="mr-1"
//                                 />
//                                 Admin
//                             </label>
//                         </div>
//                     </div>
//                     <button
//                         type="submit"
//                         className="w-full bg-pink-700 text-white px-4 py-2 rounded hover:bg-pink-900"
//                     >
//                         Connexion
//                     </button>
//                 </form>
//             </div>
//             <div className="w-full md:w-1/2 h-1/2 md:h-full flex justify-center items-center bg-pink-700">
//                 <img src="/fff.png" alt="logo" className="max-w-xs w-2/5 md:w-auto" />
//             </div>
//         </div>
//     );
// }
