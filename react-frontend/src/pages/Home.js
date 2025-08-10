import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FiSettings } from "react-icons/fi";

const Home = ({ ringtone }) => {
  const navigate = useNavigate();
  // localStorage에서 설정값 불러오기, 없으면 기본값 사용
  const savedSettings = JSON.parse(
    localStorage.getItem("hoepi-on-settings")
  ) || { duration: 10, caller: "엄마" };

  const [timeLeft, setTimeLeft] = useState(savedSettings.duration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // 설정이 변경되면 타이머 시간도 업데이트
    setTimeLeft(savedSettings.duration);
  }, [savedSettings.duration]);

  useEffect(() => {
    if (!isActive) return;

    if (timeLeft === 0) {
      ringtone.loop = true;
      ringtone.play();
      navigate("/fake-call");
      setIsActive(false); // 타이머 비활성화
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeLeft, navigate, ringtone]);

  const toggleTimer = () => {
    if (isActive) {
      // 타이머가 활성화된 상태에서 누르면 초기화
      setIsActive(false);
      setTimeLeft(savedSettings.duration);
    } else {
      // 비활성화 상태에서 누르면 시작
      setIsActive(true);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <Container>
      <Header>
        <Title>핑계 ON</Title>
        <SettingsButton onClick={() => navigate("/settings")}>
          <FiSettings size={24} />
        </SettingsButton>
      </Header>

      <TimerCircle onClick={toggleTimer} isActive={isActive}>
        {isActive ? formatTime(timeLeft) : "START"}
      </TimerCircle>

      <MenuContainer>
        <MenuButton onClick={() => navigate("/excuse")}>
          약속 거절
          <br />
          멘트 추천
        </MenuButton>
        <MenuButton onClick={() => navigate("/smalltalk")}>
          스몰 토크
          <br />
          멘트 추천
        </MenuButton>
      </MenuContainer>
    </Container>
  );
};

// --- Styled Components ---
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  height: 100vh;
  background-color: white;
  max-width: 480px;
  margin: auto;
`;

const Header = styled.header`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 24px;
  margin: 0;
`;

const SettingsButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
`;

const TimerCircle = styled.div`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  border: 5px solid ${(props) => (props.isActive ? "#e74c3c" : "#3498db")};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 48px;
  font-weight: bold;
  color: ${(props) => (props.isActive ? "#e74c3c" : "#3498db")};
  cursor: pointer;
  margin: 40px 0;
  transition: all 0.3s ease;
`;

const MenuContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  width: 100%;
`;

const MenuButton = styled.button`
  padding: 20px;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  border: 2px solid #ddd;
  border-radius: 10px;
  background-color: #f9f9f9;
  cursor: pointer;
  height: 100px;

  &:hover {
    background-color: #eee;
  }
`;

export default Home;
