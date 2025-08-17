export default {
    testEnvironment: "jsdom",   // now works after installing jest-environment-jsdom
    transform: {
        "^.+\\.(js|jsx)$": "babel-jest"
    },
    moduleFileExtensions: ["js", "jsx"],
    setupFilesAfterEnv: ["@testing-library/jest-dom"]
};
