# GCP Vertex AI 설정 가이드

이 프로젝트는 Google Cloud의 Vertex AI (Gemini)를 사용합니다.

## 1. GCP 프로젝트 생성 및 API 활성화

1. [Google Cloud Console](https://console.cloud.google.com/)에 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. **Vertex AI API** 활성화:
   - 좌측 메뉴 > APIs & Services > Enable APIs and Services
   - "Vertex AI API" 검색 및 활성화

## 2. Service Account 생성

1. [Service Accounts 페이지](https://console.cloud.google.com/iam-admin/serviceaccounts) 이동
2. "CREATE SERVICE ACCOUNT" 클릭
3. Service account 정보 입력:
   - Name: `gemi-shopper-service`
   - Description: `Service account for Gemi Shopper AI`
4. "CREATE AND CONTINUE" 클릭
5. Role 선택:
   - `Vertex AI User` 역할 추가
6. "DONE" 클릭

## 3. Service Account Key 생성 및 다운로드

1. 생성된 Service Account 클릭
2. "KEYS" 탭 이동
3. "ADD KEY" > "Create new key" 선택
4. Key type: **JSON** 선택
5. "CREATE" 클릭 → JSON 파일 자동 다운로드

## 4. 프로젝트에 설정

### 방법 1: JSON 파일을 프로젝트 루트에 저장 (권장)

1. 다운로드한 JSON 파일을 프로젝트 루트에 `gcp-service-account.json`으로 저장
   ```
   gemi-shopper/
   ├── gcp-service-account.json  ← 여기에 저장
   ├── app/
   ├── components/
   └── ...
   ```

2. `.env.local` 파일 수정:
   ```env
   GOOGLE_CLOUD_PROJECT=your-actual-project-id
   GOOGLE_CLOUD_LOCATION=us-central1
   GOOGLE_APPLICATION_CREDENTIALS=./gcp-service-account.json
   ```

### 방법 2: 환경 변수로 절대 경로 지정

1. JSON 파일을 원하는 위치에 저장
2. `.env.local` 파일 수정:
   ```env
   GOOGLE_CLOUD_PROJECT=your-actual-project-id
   GOOGLE_CLOUD_LOCATION=us-central1
   GOOGLE_APPLICATION_CREDENTIALS=C:/path/to/your/service-account.json
   ```

## 5. 프로젝트 ID 확인 (중요!)

**Project ID**는 GCP에서 프로젝트를 식별하는 **고유 ID**입니다.

### 확인 방법:
1. [GCP Console](https://console.cloud.google.com/) 접속
2. 상단의 프로젝트 선택 드롭다운 클릭
3. 프로젝트 목록에서 **ID** 열에 표시된 값 확인
   - 예: `my-project-123456` (숫자가 포함된 고유 ID)
   - ⚠️ **주의**: "프로젝트 이름"이 아닌 "프로젝트 ID"를 사용해야 합니다!

또는 [대시보드](https://console.cloud.google.com/home/dashboard)의 "프로젝트 정보" 카드에서도 확인 가능합니다.

### 예시:
```env
# ❌ 잘못된 예 (프로젝트 이름)
GOOGLE_CLOUD_PROJECT=My Test Project

# ✅ 올바른 예 (프로젝트 ID)
GOOGLE_CLOUD_PROJECT=my-test-project-123456
```

## 6. 개발 서버 재시작

```bash
npm run dev
```

## 보안 주의사항

⚠️ **중요**: Service Account JSON 파일은 민감한 정보입니다!

- ✅ `.gitignore`에 `gcp-service-account.json` 포함되어 있는지 확인
- ✅ GitHub 등에 절대 커밋하지 마세요
- ✅ 프로덕션 환경에서는 환경 변수 또는 Secret Manager 사용 권장

## 문제 해결

### "Could not load the default credentials" 에러
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- `GOOGLE_APPLICATION_CREDENTIALS` 경로가 올바른지 확인
- JSON 파일이 실제로 존재하는지 확인
- 개발 서버를 재시작했는지 확인

### API 호출 실패
- Vertex AI API가 활성화되어 있는지 확인
- Service Account에 "Vertex AI User" 권한이 있는지 확인
- JSON 파일이 손상되지 않았는지 확인 (유효한 JSON 형식인지)

## 참고 자료

- [Vertex AI 문서](https://cloud.google.com/vertex-ai/docs)
- [Service Account 인증](https://cloud.google.com/docs/authentication/getting-started)
- [Gemini API 가이드](https://cloud.google.com/vertex-ai/docs/generative-ai/model-reference/gemini)
