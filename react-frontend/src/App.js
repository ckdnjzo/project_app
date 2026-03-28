import React, { useState } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import SuggestionPage from "./pages/SuggestionPage";
import FakeCallScreen from "./pages/FakeCallScreen";
import { createGlobalStyle } from "styled-components";

// 전역 스타일 설정
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #f0f0f0;
  }

  * {
    box-sizing: border-box;
  }
`;

function App() {
  // 앱 전체에서 사용할 벨소리 객체 (전역 관리)
  const [ringtone] = useState(new Audio("/ringtone.mp3"));

  return (
    <>
      <GlobalStyle />
      <Router>
        <Routes>
          <Route path="/" element={<Home ringtone={ringtone} />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/excuse" element={<SuggestionPage type="excuse" />} />
          <Route
            path="/smalltalk"
            element={<SuggestionPage type="smalltalk" />}
          />
          <Route
            path="/fake-call"
            element={<FakeCallScreen ringtone={ringtone} />}
          />
        </Routes>
      </Router>
    </>
  );
}

export default App;
