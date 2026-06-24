module.exports = {
  preset: "react-native",
  transform: {
    "^.+\\.tsx?$": ["ts-jest", {
       tsconfig: "tsconfig.json",
       jsx: "react-jsx"
    }]
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  testPathIgnorePatterns: ["/node_modules/", "/android/", "/ios/"],
  transformIgnorePatterns: [
    "node_modules/(?!(react-native|@react-native|@react-navigation)/)"
  ],
  moduleNameMapper: {
    "^@domain/(.*)$": "<rootDir>/src/domain/$1",
    "^@data/(.*)$": "<rootDir>/src/data/$1",
    "^@presentation/(.*)$": "<rootDir>/src/presentation/$1",
    "^@infrastructure/(.*)$": "<rootDir>/src/infrastructure/$1",
    "^@core/(.*)$": "<rootDir>/src/core/$1"
  }
};
