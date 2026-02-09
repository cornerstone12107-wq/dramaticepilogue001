# 이미지 추가 방법

## PPT 그림을 웹 페이지에 넣는 방법

### 1단계: 이미지 파일 준비
PPT에서 사용하신 그림들을 이미지 파일로 저장하세요:
- PPT에서 이미지를 마우스 우클릭 → "그림으로 저장"
- 또는 PPT를 PDF로 저장 후 스크린샷
- 권장 포맷: JPG, PNG, WebP

### 2단계: 이미지 파일을 images 폴더에 복사
```bash
# 터미널에서 실행
cp /경로/to/your/이미지.jpg /Users/jeff/.gemini/antigravity/scratch/sermon-webpage/images/
```

또는 Finder에서:
1. `/Users/jeff/.gemini/antigravity/scratch/sermon-webpage/images/` 폴더 열기
2. PPT 이미지 파일들을 드래그 앤 드롭

### 3단계: 파일명 예시
이렇게 이름을 정리하면 좋습니다:
- `banana-art.jpg` - 바나나 작품 이미지
- `painting.jpg` - 그림 이미지  
- `ipad.jpg` - 아이패드 이미지
- `burning-bush.jpg` - 불타는 떨기나무 이미지

### 4단계: HTML에 이미지 추가
이미지를 넣고 싶은 위치에 이렇게 코드를 추가하면 됩니다:

```html
<div class="image-container" data-aos="fade-up">
    <img src="images/banana-art.jpg" alt="바나나 작품">
    <p class="image-caption">카텔란의 "코미디언"</p>
</div>
```

## 현재 이미지를 넣기 좋은 위치

### 바나나 이야기 섹션
- 실제 바나나 작품 사진
- 위치: `<!-- 바나나 이야기 -->` 섹션

### 그림 이야기 섹션  
- 그림 예시 이미지
- 위치: `<!-- 그림 이야기 -->` 섹션

### 아이패드 이야기 섹션
- 아이패드 에어 2 사진
- 갤럭시 S3 사진
- 위치: `<!-- 아이패드 이야기 -->` 섹션

### 성경 이야기 섹션
- 불타는 떨기나무 일러스트
- 모세 이미지
- 위치: `<!-- 성경봉독 -->` 섹션

## 이미지가 준비되면 알려주세요!
이미지 파일들을 images 폴더에 넣으신 후, 파일명을 알려주시면 제가 HTML 코드에 자동으로 추가해드리겠습니다.
