import React, { useState } from "react";
import { Box, Card, Typography, Grid, TextField, Button } from "@mui/material";
import backGroudImage from "../assets/illustration.jpg"



export default function Design() {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")

    const mockdata = 
        { UserName: "Mariappan", Password: "mari@12" }
    

    const handleClick = () => {
        if(mockdata.UserName === userName && mockdata.Password === password) 
        {
            alert(`Yess Your Name is matched with mock data(Happy deyyyy)...!!!!`);
        }
        else{
            alert(`Soory!! given data is not matched with mockdata`);

        }
    }

    return (
        <>
            <Box
                sx={{
                    display: "flex", justifyContent: "center", alignItems: "center", height: "100vh",
                }}
            >
                <Card
                    sx={{
                        width: "1300px", height: "700px", backgroundImage: `url(${backGroudImage})`, backgroundSize: "cover",
                        backgroundPosition: "center", borderRadius: "20px",
                        border: "5px solid #386641",
                        position: "relative",
                    }}
                >
                    <Grid container spacing={1}>
                        <Grid size={12} sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                            <Card
                                sx={{
                                    width: "470px",
                                    height: "600px",
                                    right: "50px", margin: "50px",
                                    borderRadius: "20px",
                                    // border:"2px solid #a7c957",
                                    boxShadow: "100px"
                                }}>
                                <Grid container spacing={1}>
                                    <Grid size={12} height={110} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <Typography sx={{ fontFamily: "cursive", fontSize: "25px", fontWeight: "bold" }}>
                                            marvelous
                                        </Typography>
                                    </Grid>
                                    <Grid size={12} height={80} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <Typography sx={{ fontFamily: "cursive", fontSize: "25px" }}>
                                            create account
                                        </Typography>
                                    </Grid>
                                    <Grid size={12} height={50} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <TextField
                                            name="userName"
                                            label="UserName"
                                            value={userName}
                                            placeholder="Enter the User Name...."
                                            size="small"
                                            borderRadius="30px"
                                            fullWidth
                                            sx={{ marginLeft: "40px", marginRight: "40px" }}
                                            onChange={(e)=>{setUserName(e.target.value)}}
                                        />
                                    </Grid>
                                    <Grid size={12} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <TextField
                                            name="Password"
                                            label="Password"
                                            value={password}
                                            placeholder="Enter the User Name...."
                                            size="small"
                                            borderRadius="30px"
                                            fullWidth
                                            sx={{ marginLeft: "40px", marginRight: "40px" }}
                                             onChange={(e)=>{setPassword(e.target.value)}}
                                        />
                                    </Grid>
                                    <Grid size={12} height={120}   onClick={handleClick} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <Button variant="contained" color="success" fullWidth sx={{ marginLeft: "40px", marginRight: "40px",
                                          
                                        }}>
                                            create account
                                        </Button>

                                    </Grid>
                                    <Grid container spacing={0} height={50}>
                                        <Grid size={12} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                            <Typography sx={{ fontFamily: "cursive", fontSize: "12px" }}>
                                                by creating an account you agree to Marvelous
                                            </Typography>

                                        </Grid>
                                        <Grid size={12} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                            <Typography sx={{ fontFamily: "cursive", fontSize: "12px" }}>
                                                <Box component={"span"} sx={{ color: "green" }}>
                                                    Terms of Services
                                                </Box> and <Box component={"span"} sx={{ color: "green" }}>
                                                    Privary Policy
                                                </Box>
                                            </Typography>
                                        </Grid>

                                    </Grid>

                                    <Grid size={12} height={75} sx={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "flex-end" }}>
                                        <Typography sx={{ fontFamily: "cursive", fontSize: "12px" }}>
                                            Have an account? <Box component={"span"} sx={{ color: "green" }}>
                                                login in
                                            </Box>
                                        </Typography>

                                    </Grid>

                                </Grid>
                            </Card>
                        </Grid>
                    </Grid>
                </Card>
            </Box >
        </>
    );
}
