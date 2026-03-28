import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Settings = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    duration: 10,
    caller: "엄마",
    ringtone: "ringtone.mp3",
  });

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("hoepi-on-settings"));
    if (savedSettings) {
      setSettings(savedSettings);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("hoepi-on-settings", JSON.stringify(settings));
    alert("설정이 저장되었습니다.");
    navigate("/");
  };

  return (
    <Container>
      <Header>프로필 설정</Header>
      <SettingItem>
        <Label>시간 선택 (초)</Label>
        <Input
          type="number"
          name="duration"
          value={settings.duration}
          onChange={handleChange}
        />
      </SettingItem>
      <SettingItem>
        <Label>발신자 설정</Label>
        <Input
          type="text"
          name="caller"
          value={settings.caller}
          onChange={handleChange}
        />
      </SettingItem>
      <SettingItem>
        <Label>벨소리 선택</Label>
        <Select
          name="ringtone"
          value={settings.ringtone}
          onChange={handleChange}
        >
          <option value="ringtone.mp3">기본 벨소리</option>
          {/* 다른 벨소리 옵션 추가 가능 */}
        </Select>
      </SettingItem>
      <SaveButton onClick={handleSave}>저장하기</SaveButton>
    </Container>
  );
};

// --- Styled Components ---
const Container = styled.div`
  padding: 20px;
  max-width: 480px;
  margin: auto;
`;
const Header = styled.h1`
  text-align: center;
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
`;
const SettingItem = styled.div`
  margin: 20px 0;
`;
const Label = styled.label`
  display: block;
  font-size: 18px;
  margin-bottom: 8px;
`;
const Input = styled.input`
  width: 100%;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 5px;
`;
const Select = styled.select`
  width: 100%;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 5px;
`;
const SaveButton = styled.button`
  width: 100%;
  padding: 15px;
  font-size: 18px;
  font-weight: bold;
  color: white;
  background-color: #3498db;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 20px;
`;

export default Settings;
