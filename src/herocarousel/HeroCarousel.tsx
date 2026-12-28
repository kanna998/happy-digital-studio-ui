import { useEffect, useState } from "react";
import {
    Box,
    Button,
    IconButton,
    MobileStepper,
    Typography,
} from "@mui/material";

import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

interface Slide {
    image: string;
    title: string;
    description: string;
}

const slides: Slide[] = [
    {
        image: "/images/banner_image.jpeg",
        title: "Happy Digital Studio",
        description: "Professional Photography & Digital Services",
    },
    {
        image: "/images/owner_image.png",
        title: "Meet Our Owner",
        description: "Serving our customers since 1990",
    },
    {
        image: "/images/studio_image.png",
        title: "Our Studio",
        description: "Quality service with professional experience",
    },
];

const HeroCarousel = () => {
    const [activeStep, setActiveStep] = useState<number>(0);

    const maxSteps = slides.length;

    // Auto slide
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveStep((prevStep) => (prevStep + 1) % maxSteps);
        }, 5000);

        return () => {
            clearInterval(timer);
        };
    }, [maxSteps]);

    const handleNext = () => {
        setActiveStep((prevStep) => (prevStep + 1) % maxSteps);
    };

    const handleBack = () => {
        setActiveStep(
            (prevStep) => (prevStep - 1 + maxSteps) % maxSteps
        );
    };

    const currentSlide = slides[activeStep];

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: {
                    xs: "300px",
                    sm: "400px",
                    md: "550px",
                },
                overflow: "hidden",
            }}
        >
            {/* Background Image */}
            <Box
                sx={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f5f5f5",
                }}
            >
                <Box
                    component="img"
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                    }}
                />
            </Box>

            {/* Dark Overlay */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "linear-gradient(to right, rgba(0,0,0,0.65), rgba(0,0,0,0.1))",
                }}
            />

            {/* Text Content */}
            <Box
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: {
                        xs: "5%",
                        md: "10%",
                    },
                    transform: "translateY(-50%)",
                    color: "white",
                    maxWidth: "600px",
                }}
            >
                <Typography
                    variant="h2"
                    sx={{
                        fontWeight: 700,
                        fontSize: {
                            xs: "2rem",
                            sm: "3rem",
                            md: "4rem",
                        },
                    }}
                >
                    {currentSlide.title}
                </Typography>

                <Typography
                    variant="h6"
                    sx={{
                        mt: 2,
                        fontSize: {
                            xs: "1rem",
                            md: "1.4rem",
                        },
                    }}
                >
                    {currentSlide.description}
                </Typography>
            </Box>

            {/* Previous Button */}
            <IconButton
                onClick={handleBack}
                aria-label="Previous slide"
                sx={{
                    position: "absolute",
                    left: 15,
                    top: "50%",
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(255,255,255,0.7)",

                    "&:hover": {
                        backgroundColor: "white",
                    },
                }}
            >
                <KeyboardArrowLeftIcon />
            </IconButton>

            {/* Next Button */}
            <IconButton
                onClick={handleNext}
                aria-label="Next slide"
                sx={{
                    position: "absolute",
                    right: 15,
                    top: "50%",
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(255,255,255,0.7)",

                    "&:hover": {
                        backgroundColor: "white",
                    },
                }}
            >
                <KeyboardArrowRightIcon />
            </IconButton>

            {/* Dots */}
            <MobileStepper
                variant="dots"
                steps={maxSteps}
                position="static"
                activeStep={activeStep}
                sx={{
                    position: "absolute",
                    bottom: 10,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "transparent",
                }}
                nextButton={
                    <Button sx={{ display: "none" }}>
                        Next
                    </Button>
                }
                backButton={
                    <Button sx={{ display: "none" }}>
                        Back
                    </Button>
                }
            />
        </Box>
    );
};

export default HeroCarousel;