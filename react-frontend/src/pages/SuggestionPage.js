import React, { useState, useEffect } from "react";
import styled from "styled-components";

// --- 임시 데이터 (Backend API 연동 전 테스트용) ---
const mockData = {
  excuse: {
    title: "약속 거절 멘트 추천",
    suggestions: [
      "앗, 어떡하죠? 그날은 이미 선약이 있어서 어려울 것 같아요. 너무 아쉽네요! 다음에 꼭 봬요!",
      "정말 가고 싶은데, 요즘 몸이 안 좋아서 약속 잡기가 좀 조심스럽네요. 미안해요!",
      "그날 갑자기 중요한 집안일이 생겨서 참석하기 어려울 것 같아요. 죄송합니다.",
    ],
    popular: ["선약 핑계", "건강 핑계", "집안일 핑계"],
  },
  smalltalk: {
    title: "스몰토크 주제 생성",
    suggestions: [
      "최근에 본 넷플릭스 시리즈 중에 재밌는 거 있으셨어요?",
      "혹시 주말에 특별한 계획 있으세요? 맛집이라도 가시나요?",
      "요즘 날씨가 딱 여행 가기 좋은데, 혹시 가고 싶은 곳 있으세요?",
    ],
    popular: ["요즘 뭐 보세요?", "주말 계획", "여행 이야기"],
  },
};

const SuggestionPage = ({ type }) => {
  const [suggestion, setSuggestion] = useState("");
  const pageData = mockData[type];

  const getNewSuggestion = () => {
    const suggestions = pageData.suggestions;
    const randomIndex = Math.floor(Math.random() * suggestions.length);
    setSuggestion(suggestions[randomIndex]);
  };

  useEffect(() => {
    getNewSuggestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  return (
    <Container>
      <Header>{pageData.title}</Header>
      <SelectBox placeholder="현재 상황을 골라주세요 (기능 구현 예정)"></SelectBox>

      <SuggestionBox>
        <p>{suggestion}</p>
      </SuggestionBox>

      <ButtonContainer>
        <ActionButton onClick={getNewSuggestion}>🔄 재추천</ActionButton>
        <ActionButton onClick={() => alert("즐겨찾기에 추가되었습니다!")}>
          ⭐ 즐겨찾기 추가
        </ActionButton>
      </ButtonContainer>

      <InfoList>
        <li>▶ 즐겨찾기 가기</li>
        <li>🔥 현재 실시간 인기 순위</li>
        <PopularList>
          {pageData.popular.map((item, index) => (
            <li key={index}>
              <b>{index + 1}.</b> {item}
            </li>
          ))}
        </PopularList>
      </InfoList>
    </Container>
  );
};

// --- Styled Components ---
const Container = styled.div`
  padding: 20px;
  max-width: 480px;
  margin: auto;
  background-color: white;
`;
const Header = styled.h1`
  font-size: 22px;
  text-align: center;
  margin-bottom: 20px;
`;
const SelectBox = styled.select`
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
  margin-bottom: 20px;
  color: #888;
`;
const SuggestionBox = styled.div`
  width: 100%;
  min-height: 100px;
  border: 2px dashed #ccc;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;

  p {
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
    text-align: center;
  }
`;
const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
`;
const ActionButton = styled.button`
  flex: 1;
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: #f9f9f9;
  cursor: pointer;
`;
const InfoList = styled.ul`
  list-style: none;
  padding: 0;
  font-size: 16px;

  li {
    margin-bottom: 10px;
  }
`;
const PopularList = styled.ol`
  padding-left: 20px;
  margin-top: 10px;
`;

export default SuggestionPage;
