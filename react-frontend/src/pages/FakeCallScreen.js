import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FiPhone, FiPhoneOff, FiClock, FiMessageSquare } from 'react-icons/fi';

const FakeCallScreen = ({ ringtone }) => {
  const navigate = useNavigate();
  const settings = JSON.parse(localStorage.getItem('hoepi-on-settings')) || { caller: '나루🍒' };

  const hangUp = () => {
    ringtone.pause();
    ringtone.currentTime = 0;
    navigate('/');
  };

  return (
    <PageContainer>
      <CallUIWrapper>
        <TopOptions>
          <OptionButton>
            <FiClock size={20} />
            <span>나중에 보기</span>
          </OptionButton>
          <OptionButton>
            <FiMessageSquare size={20} />
            <span>메시지</span>
          </OptionButton>
        </TopOptions>

        <CallerInfo>
          <CallerName>{settings.caller}</CallerName>
          <CallingText>iPhone</CallingText>
        </CallerInfo>

        <BottomActions>
          <ActionButton onClick={hangUp} color="red">
            <FiPhoneOff size={32} />
            <span>거절</span>
          </ActionButton>
          <ActionButton onClick={hangUp} color="green">
            <FiPhone size={32} />
            <span>응답</span>
          </ActionButton>
        </BottomActions>
      </CallUIWrapper>
    </PageContainer>
  );
};

// --- Styled Components (레이아웃 수정) ---

// 전체 페이지 레이아웃 (다른 페이지와 동일한 틀)
const PageContainer = styled.div`
  max-width: 480px;
  margin: auto;
  padding: 20px;
  background-color: #fff; // 전체 페이지 배경은 흰색
`;

// 실제 통화 UI를 감싸는 박스 (어두운 테마 유지)
const CallUIWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 80vh; /* 화면 높이의 80% 정도로 조정 */
  min-height: 600px;
  background-color: #333;
  color: white;
  padding: 40px 20px;
  border-radius: 20px; /* 둥근 모서리 */
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
`;

const TopOptions = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

const OptionButton = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  opacity: 0.8;
`;

const CallerInfo = styled.div``;

const CallerName = styled.h1`
  font-size: 42px;
  margin: 0;
  font-weight: 400;
`;

const CallingText = styled.p`
  font-size: 20px;
  margin-top: 10px;
  color: #ccc; /* 배경이 어두우므로 더 밝은 색으로 */
`;

const BottomActions = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const ActionButton = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: pointer;

  & > svg {
    width: 70px;
    height: 70px;
    border-radius: 50%;
    padding: 18px;
    background-color: ${props => (props.color === 'red' ? '#f44336' : '#4caf50')};
  }

  & > span {
    font-size: 16px;
  }
`;

export default FakeCallScreen;