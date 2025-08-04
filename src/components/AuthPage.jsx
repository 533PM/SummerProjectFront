import React, { useRef } from "react";
import styled from "styled-components";

const AuthPageContainer = styled.div`
witdth: 393px;  
height: 852px;
min-height: 100vh;
  background: #f1f5f2;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Noto Sans KR', sans-serif;
`;

const TitleRow = styled.div`
  width: 100%;
  max-width: 393px;
  margin-top: 28px;
  display: flex;
  align-items: center;
`;
const TitleIcon = styled.button`
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  border-radius: 8px;
  margin-right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #d1d5d1;
  cursor: pointer;
  padding: 0;
`;
const TitleText = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #000;
`;

const SubtitleContainer = styled.div`
  width: 100%;
  max-width: 393px;
  margin-top: 30px;
  margin-bottom: 12px;
`;
const Subtitle = styled.div`
  font-size: 18px;
  font-weight: 500;
  color: #000;
  display: flex;
  align-items: center;
`;
const Green = styled.span`
  color: #4caf50;
  font-weight: 700;
`;
const Subtitle2 = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #000;
`;

const InputBox = styled.div`
  width: 360px;
  background: #fff;
  border-radius: 12px;
  margin: 12px 0 0 0;
  padding: 12px 16px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
`;
const Input = styled.input`
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
  color: #000;
  background: transparent;
  &::placeholder {
    color: #999;
    font-family: 'Noto Sans KR', sans-serif;
    font-size: 16px;
    font-weight: 400;
    font-style: normal;
  }
`;
const TextAreaBox = styled.div`
  width: 360px;
  background: #fff;
  border-radius: 12px;
  margin: 16px 0 0 0;
  padding: 12px 16px;
  box-sizing: border-box;
`;
const TextArea = styled.textarea`
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
  color: #000;
  background: transparent;
  resize: none;
  min-height: 120px;
  &::placeholder {
    color: #999;
    font-family: 'Noto Sans KR', sans-serif;
    font-size: 16px;
    font-weight: 400;
    font-style: normal;
  }
`;

const PhotoBox = styled.label`
  width: 70px;
  height: 70px;
  background: #fff;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border: 1.5px dashed #dbe4dd;
  flex-shrink: 0;
`;
const Plus = styled.div`
  font-size: 32px;
  color: #dbe4dd;
  font-weight: 700;
`;
const PhotoInput = styled.input`
  display: none;
`;
const PreviewImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
`;

const ButtonRow = styled.div`
  width: 360px;
  display: flex;
  justify-content: space-between;
  margin: 40px 0 0 0;
`;
const Button = styled.button`
  width: 172px;
  height: 60px;
  border-radius: 12px;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
`;
const SkipButton = styled(Button)`
  background: #dbe4dd;
  color: #767676;
`;
const SubmitButton = styled(Button)`
  background: #4caf50;
  color: #fff;
`;

const InputAreaContainer = styled.div`
  width: 360px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  margin-left: 12px;
`;

export default function AuthPage() {
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [photo, setPhoto] = React.useState(null);
  const fileInputRef = useRef();

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <AuthPageContainer>
      <TitleRow>
        <TitleIcon onClick={() => window.history.back()} aria-label="뒤로가기">&#60;</TitleIcon>
        <TitleText>선풍기 사용</TitleText>
      </TitleRow>
      <SubtitleContainer>
        <Subtitle>
          이번 주의 작은 <Green>실천</Green>,
        </Subtitle>
        <Subtitle2>간단히 남겨보고 인증해보세요</Subtitle2>
      </SubtitleContainer>
      <InputAreaContainer>
        <InputBox>
          <Input
            type="text"
            placeholder="제목을 입력해 주세요"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </InputBox>
        <TextAreaBox>
          <TextArea
            placeholder="내용을 입력해 주세요"
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={6}
          />
        </TextAreaBox>
        <PhotoBox>
          {photo ? <PreviewImg src={photo} alt="첨부 이미지" /> : <Plus>+</Plus>}
          <PhotoInput
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handlePhotoChange}
          />
        </PhotoBox>
      </InputAreaContainer>
      <ButtonRow>
        <SkipButton>다음에 할게요</SkipButton>
        <SubmitButton>인증하기</SubmitButton>
      </ButtonRow>
    </AuthPageContainer>
  );
} 