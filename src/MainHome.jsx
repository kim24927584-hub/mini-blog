import React from 'react'
import styled from 'styled-components';
const boardList = [
    {
        id: 1,
        name: '홍길동',
        title: '안녕하세요',
        content: '처음뵙겠습니다.'
    },
    {
        id: 2,
        name: '김철수',
        title: '리액트 공부 시작했습니다',
        content: '『소플의 처음 만난 리액트』로 공부 중이에요. 같이 공부해요!'
    },
    {
        id: 3,
        name: '이영희',
        title: 'useState가 헷갈려요',
        content: 'state를 바꿨는데 화면이 바로 안 바뀌는 이유가 뭘까요?'
    },
    {
        id: 4,
        name: '박민수',
        title: 'styled-components 써봤어요',
        content: 'CSS를 컴포넌트 안에서 쓸 수 있어서 편하네요.'
    },
    {
        id: 5,
        name: '최지은',
        title: '오늘 점심 메뉴 추천',
        content: '김치찌개 vs 돈까스, 여러분의 선택은?'
    },
    {
        id: 6,
        name: '정우성',
        title: 'props와 state 차이',
        content: 'props는 부모가 주는 값, state는 컴포넌트가 직접 관리하는 값이라고 이해했어요.'
    },
    {
        id: 7,
        name: '한소희',
        title: 'Vite 빠르네요',
        content: 'CRA보다 개발 서버가 훨씬 빨리 뜨는 것 같아요.'
    },
    {
        id: 8,
        name: '오세훈',
        title: 'map 함수로 목록 그리기',
        content: '배열을 map으로 돌릴 때 key를 꼭 넣어야 한다는 걸 배웠습니다.'
    }
]
const CardBox = styled.div`
    border: 1px solid black;
    background-color: lightgrey;
    padding: 5px 10px;
    margin-bottom: 10px
`
const CardBody = styled.div`

`
const CardTitle = styled.h5`
    display: inline;
    margin-right: 10px
`
const CardName = styled.span`
    font-size: 10px
`
function MainHome() {
  return (
    <div>
        {boardList.map(board => (
            <CardBox id={board.id}>
                <CardBody>
                    <CardTitle>{board.title}</CardTitle>
                    <CardName>{board.name}</CardName>
                    <p>{board.content}</p>
                </CardBody>
            </CardBox>
        ))}
        
    </div>
  )
}

export default MainHome