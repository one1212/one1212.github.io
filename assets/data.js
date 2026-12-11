/* 포트폴리오 프로젝트 데이터 — 내용을 고치려면 이 파일만 수정하면 됩니다. */
window.PROJECTS = [
{
  id: "azure-3tier",
  num: "01",
  org: "KDT 멀티클라우드 엔지니어 부트캠프",
  title: "Azure를 사용한 3-tier 인프라 구축",
  one: "반려동물 예약 서비스 Pet Clinic을 Azure 위 Web–WAS–DB 3계층으로 구축하고, 장애와 데이터 삭제를 직접 재현해 복구를 증명했습니다.",
  period: "2026.10.19 — 10.30",
  team: "6인 팀 · 두룹두룹두",
  role: "WAS + DB 구현 · 부하·장애복구 테스트 · 보안 강화",
  url: "azure · petclinic-3tier · 최종 아키텍처",
  cover: "img/az-final.jpg",
  tech: ["Azure VMSS","Application Gateway","Internal Load Balancer","MySQL Flexible Server","Zone-redundant HA","PITR","Key Vault","Azure Bastion","NAT Gateway","Azure Monitor","Grafana","Tomcat"],
  kpis: [["38.3초","강제 장애 조치 실측 RTO"],["10 / 10건","DROP TABLE 후 PITR 복원"],["2 → 10대","VMSS 자동 확장 범위"]],
  sections: [
    { t:"핵심 요약", s:"한 줄 정의 · 핵심 가치", b:[
      {lead:"WAS와 DB 계층을 맡아 Zone-redundant MySQL 고가용성과 PITR 백업을 구성하고, ‘정말 복구되는가’를 쓰기 부하 중 강제 장애 조치와 테이블 삭제로 직접 검증했습니다."},
      {cards:[
        ["고가용성","Primary와 Standby를 서로 다른 가용 영역에 두고, 쓰기 중 강제 장애 조치로 전환을 확인했습니다."],
        ["백업 · 복구","예약 테이블을 DROP한 뒤 PITR로 새 서버를 만들어 10건을 모두 되살렸습니다."],
        ["보안","DB 비밀번호는 Key Vault에서만 꺼내 쓰고, 3306 포트는 WAS 서브넷에만 열었습니다."]
      ]}
    ]},
    { t:"배경과 문제 정의", s:"목표 · 팀 역할", b:[
      {p:"과제는 “트래픽이 몰려도, 장애가 나도 멈추지 않는 웹 서비스”였습니다. 팀은 다음 네 가지를 목표로 잡았습니다."},
      {list:[
        "<b>확장</b> — 평시 2대, 부하가 몰리면 최대 10대까지 늘어나는 Web·WAS 계층",
        "<b>고가용성</b> — DB 한 대가 멈춰도 서비스가 이어지는 Zone-redundant 구성",
        "<b>복구 목표</b> — 최종 설계 기준 RPO 1시간 · RTO 3시간",
        "<b>보안</b> — 비밀번호·DB 포트가 외부와 로그에 노출되지 않는 구조"
      ]},
      {p:"6명이 영역별로 권한을 나눠 운영했고, 저는 <b>WAS + DB 파트(2명)</b>를 맡아 WAS 배포·확장, DB 설정과 연결 장애 대응을 담당했습니다."},
      {fig:"img/az-roles.jpg", cap:"팀 권한 구조 — 담당 영역별 최소 권한(Contributor) 분리"}
    ]},
    { t:"아키텍처 설계", s:"단계별 발전", b:[
      {p:"단일 VM 3-tier에서 출발해, 장애와 확장을 하나씩 해결하며 구조를 발전시켰습니다. 서비스는 비용·성능을 비교해 Load Balancer, B2as_v2 VM, MySQL Flexible Server를 골랐습니다."},
      {figs:[["img/az-step1.jpg","Step 1. 서브넷을 나눈 단일 VM 3-tier"],["img/az-step2.jpg","Step 2. VMSS · 가용 영역 · DB Primary/Standby"]]},
      {fig:"img/az-final.jpg", cap:"최종 아키텍처 — App Gateway, Internal LB, Key Vault, 모니터링까지"}
    ]},
    { t:"WAS–DB 구현", s:"제가 맡은 계층", b:[
      {p:"WAS VMSS는 Internal Load Balancer 뒤에서 8080으로 받고, 각 인스턴스는 커넥션 풀을 통해 Private Subnet의 MySQL(3306)에 연결됩니다. DB는 Primary와 Standby를 다른 가용 영역에 둔 Zone-redundant HA로 구성했습니다."},
      {figs:[["img/az-tier.jpg","App · DB 계층 상세 (Primary :3306 / Standby)"],["img/az-pool.jpg","WAS 인스턴스 → 커넥션 풀 → MySQL"]]},
      {fig:"img/az-processlist.jpg", cap:"SHOW FULL PROCESSLIST — 여러 WAS 인스턴스에서 들어온 연결을 직접 확인", dark:true}
    ]},
    { t:"장애 조치 · 복구 검증", s:"직접 재현해서 증명", b:[
      {p:"“설정했다”가 아니라 “복구된다”를 보여주기 위해, 실제 쓰기가 일어나는 중에 장애를 일으키고 데이터를 지웠다가 되살렸습니다."},
      {steps:[
        ["쓰기 부하 걸기","0.5초마다 INSERT를 반복하는 루프로 DB에 계속 쓰면서 성공/실패를 시각과 함께 기록했습니다.","img/az-load.jpg",true],
        ["강제 장애 조치","Azure 포털에서 고가용성 ‘강제 장애 조치(failover)’를 실행해 Primary를 내렸습니다.","img/az-failover.jpg",false],
        ["전환 구간 관찰","FAIL이 이어지다 Standby가 승격되며 다시 OK로 돌아오는 구간을 로그로 확인했습니다.","img/az-faillog.jpg",true],
        ["RTO 측정","첫 FAIL부터 복구 OK까지 38.3초, 실패 요청 16건. 목표 RTO와 비교해 충분한 여유를 확인했습니다.","img/az-rto.jpg",true]
      ]},
      {p:"이어서 운영 중 실수로 테이블을 지운 상황을 가정해 PITR(특정 시점 복원)을 검증했습니다."},
      {steps:[
        ["삭제 직전 시각 기록 후 DROP","예약 10건이 있는 grooming_bookings 테이블을 삭제하기 직전의 시각을 남겼습니다.","img/az-drop.jpg",true],
        ["PITR 서버 생성","삭제 직전 시점으로 새 MySQL 서버(mysql-middle-db-pitr)를 만들었습니다.","img/az-pitr.jpg",false],
        ["데이터 확인","복원 서버에서 COUNT(*) = 10 — 삭제한 예약 데이터 10건을 모두 되살렸습니다.","img/az-count.jpg",true]
      ]}
    ]},
    { t:"보안 강화", s:"비밀번호와 포트 지키기", b:[
      {list:[
        "<b>Key Vault</b> — WAS가 시작될 때 DB 비밀번호를 Key Vault Secret에서 조회. 네트워크·IAM 조건을 통과해야만 성공",
        "<b>NSG</b> — DB 3306 포트는 WAS 서브넷에서 오는 요청만 허용",
        "<b>TLS · Bastion</b> — DB 연결은 TLS, 서버 접속은 공인 IP 없이 Bastion으로만"
      ]},
      {figs:[["img/az-keyvault.jpg","Key Vault Secret 조회 흐름 (성공 / 접근 거부)"],["img/az-logcheck.jpg","Tomcat 로그에 DB 비밀번호가 남지 않는지 검증"]]}
    ]},
    { t:"성과와 배운 점", s:"결과 · 회고", b:[
      {metrics:[["38.3초","강제 장애 조치 실측 RTO"],["10 / 10건","PITR로 복원한 예약 데이터"],["8 / 10","팀 자체 평가"]]},
      {fig:"img/az-grafana.jpg", cap:"부하 테스트 중 Grafana 대시보드 — 요청 증가에 따른 지표 변화"},
      {p:"복제·백업·복구 목표가 왜 필요한지 숫자로 체감했습니다. 장애는 ‘안 나게’ 하는 것만큼 ‘났을 때 얼마나 빨리, 얼마나 잃지 않고’ 돌아오느냐가 중요하다는 것을 배웠습니다."},
      {quote:"<b>아쉬움</b> — 막혔을 때 혼자 붙잡고 있다가 해결이 늦어진 순간이 있었습니다. 먼저 물었다면 더 빨랐을 것이라는 경험이 ‘먼저 다가가 상의하는’ 지금의 습관을 만들었습니다."},
      {fig:"img/team-mid.jpg", cap:"중간 프로젝트 발표 현장"}
    ]}
  ]
},
{
  id: "arkblock",
  num: "02",
  org: "우송비트 고급과정 · 1조",
  title: "ArkBlock: AI 채팅·문서 관리 통합 서비스",
  one: "채팅 대화를 LLM으로 요약해 프롬프트를 만들고, 문서를 버전별로 관리하며, RAG로 문서 내용을 출처와 함께 찾아주는 서비스입니다.",
  period: "2025 2학기 — 2026.02 · 약 3개월",
  team: "팀 프로젝트",
  role: "웹 클라이언트 개발 · 서버 연동 · 팀 소통 촉진",
  url: "arkblock · 문서 지식 검색",
  cover: "img/ark-arch.jpg",
  tech: ["FastAPI","PostgreSQL","pgvector","Kafka","WebSocket","JWT","LlamaIndex","bge-m3","Gemini","Gemma2 · Ollama","OCR","HTML · CSS · JS"],
  kpis: [["7개","테이블로 설계한 데이터 모델"],["5개","연동한 API 그룹"],["출처 표시","RAG 답변 신뢰성"]],
  sections: [
    { t:"핵심 요약", s:"한 줄 정의 · 핵심 가치", b:[
      {lead:"흩어진 대화와 문서를 한곳에 모으고, 문서 속 지식을 출처와 함께 찾아주며, 개인정보는 분리 보관하는 AI 협업 서비스를 만들었습니다."},
      {cards:[
        ["RAG 검색","질문하면 문서에서 답을 찾아 참조 문서와 함께 보여줍니다."],
        ["버전 관리","같은 문서의 여러 버전을 보관하고, 사용할 버전을 고를 수 있습니다."],
        ["개인정보 보호","문서 속 개인정보는 마스킹하고 원본은 token_vault에 따로 보관합니다."]
      ]}
    ]},
    { t:"배경과 문제 정의", s:"기존 방식의 한계", b:[
      {p:"문서는 계속 쌓이는데, 필요한 정보를 정확히 찾기는 점점 어려워집니다. 팀은 기존 문서 관리·검색의 한계를 세 가지로 정리했습니다."},
      {list:[
        "<b>정보 신뢰성 부족</b> — 키워드 검색은 맥락을 놓치고, 결과의 출처가 불분명합니다.",
        "<b>비효율적인 문서 관리</b> — 수동 버전 관리로 수정 이력 추적과 이전 버전 복원이 어렵습니다.",
        "<b>AI 활용의 어려움</b> — 좋은 답을 얻으려면 프롬프트 작성 요령이 필요합니다."
      ]}
    ]},
    { t:"시스템 구조", s:"클라이언트 · 서버 · DB · 외부 API", b:[
      {fig:"img/ark-arch.jpg", cap:"서비스 구조도 — FastAPI 게이트웨이, 서비스 계층, TokenVault, PostgreSQL · Kafka · 외부 AI"},
      {fig:"img/ark-func.jpg", cap:"기능 구성도 — 제가 맡은 클라이언트(왼쪽)와 서버 기능의 연결"}
    ]},
    { t:"데이터 설계", s:"DB 관점에서 본 ArkBlock", b:[
      {p:"이 프로젝트에서 데이터가 어떻게 흐르고 저장되는지 처음 깊게 보게 됐습니다. 회원·채팅·문서·임베딩·개인정보를 역할별 테이블로 나눴습니다."},
      {fig:"img/ark-erd.jpg", cap:"DB 설계(ERD)"},
      {table:[["테이블","역할"],
        ["users","회원 정보, 해시된 비밀번호"],
        ["chat_rooms · room_members · chat_messages","채팅방, 참여 여부, 실시간 메시지 저장"],
        ["file_versions","원본 파일명·버전·업로더·활성 버전(is_active) 관리"],
        ["data_embeddings","문서 분석 결과 벡터(pgvector) — RAG 검색 대상"],
        ["token_vault","문서에서 찾아낸 개인정보 원본을 분리·암호화 보관"]]}
    ]},
    { t:"내가 만든 화면", s:"웹 클라이언트 · 서버 연동", b:[
      {p:"로그인 → 채팅 → 문서 관리로 이어지는 흐름에 맞춰 화면을 설계했습니다. 서버가 완성되기를 기다리지 않고 백엔드 팀원과 서버 구조를 함께 분석해, API·실시간 채팅 연동 방식을 맞춰 나갔습니다."},
      {figs:[["img/ark-login.jpg","로그인 화면"],["img/ark-chat.jpg","실시간 채팅"]]},
      {figs:[["img/ark-rag.jpg","문서 지식 검색 — 참조 문서 표시"],["img/ark-files.jpg","문서 버전 목록"]]},
      {figs:[["img/ark-rag3.jpg","RAG 답변과 참조 문서"],["img/ark-rag2.jpg","문서 기반 비용 비교 답변"]]}
    ]},
    { t:"협업", s:"끊긴 소통 다시 잇기", b:[
      {p:"역할이 세분화된 3개월 프로젝트라 몰입도 차이와 의견 충돌이 잦았고, 감정싸움으로 소통이 끊긴 시기도 있었습니다."},
      {p:"저는 양쪽 이야기를 먼저 듣고 오해를 풀 수 있게 다리를 놓았고, 굳은 회의 분위기를 바꾸려 먼저 다가갔습니다. 덕분에 팀원들이 서로 사과하고 의견을 조율해 끝까지 완성할 수 있었습니다."},
      {quote:"<b>원칙의 증거</b> — “처음 만났을 때, 내가 먼저 손을 내밀어라.” 이 경험이 고객 곁의 엔지니어라는 제 방향을 만들었습니다."}
    ]},
    { t:"성과와 배운 점", s:"결과 · 회고", b:[
      {p:"JWT 로그인, Kafka 실시간 채팅, 문서 버전 관리, RAG 문서 검색, Gemini·LlamaCloud·Ollama 연동이 하나로 동작하는 서비스를 완성해 시연했습니다."},
      {p:"먼저 다가가 소통하면 낯선 서버 환경에서도 시너지를 낼 수 있었습니다. 그리고 화면 뒤에서 데이터가 흐르는 길을 따라가다 보니, 관심이 자연스럽게 데이터베이스로 넓어졌습니다."}
    ]}
  ]
},
{
  id: "ai-raseo",
  num: "03",
  org: "우송대학교 AI융합캡스톤디자인 · 3조",
  title: "알아서(AI-Raseo): AI 자동 분리수거 · 실시간 모니터링",
  one: "쓰레기를 넣으면 AI가 4종으로 자동 분류하고, 관리자는 적재량을 대시보드에서 실시간으로 보고 원격으로 비울 수 있는 스마트 쓰레기통입니다.",
  period: "2026.03 — 06",
  team: "4인 팀",
  role: "웹 UI/UX(React 대시보드) · WebSocket 실시간 통신",
  url: "station-cluster · 실시간 모니터링",
  cover: "img/cap-system.jpg",
  tech: ["React","Vite","WebSocket","FastAPI","MQTT · Mosquitto","SQLite","SQLAlchemy","Raspberry Pi 5","Arduino","Gemini API","MobileNetV2"],
  kpis: [["4종","캔 · 종이 · 플라스틱 · 일반 자동 분류"],["80%","적재량 경고 임계값"],["A0","6학점 캡스톤 성적"]],
  sections: [
    { t:"핵심 요약", s:"한 줄 정의 · 핵심 가치", b:[
      {lead:"투입 → AI 판별 → 분류 → 적재량 보고 → 대시보드로 이어지는 흐름을 하나로 연결했고, 저는 관리자가 보는 화면과 실시간 통신을 맡았습니다."},
      {cards:[
        ["자동 분류","카메라 이미지로 4종을 판별하고, 확신이 낮으면 일반 쓰레기로 보내 재활용 오염을 막습니다."],
        ["실시간 모니터링","적재량과 분류 결과가 WebSocket으로 대시보드에 바로 반영됩니다."],
        ["원격 제어","관리자가 화면에서 비움 명령을 보내면 MQTT로 기기에 전달됩니다."]
      ]}
    ]},
    { t:"배경과 문제 정의", s:"캠퍼스 분리수거의 불편", b:[
      {list:[
        "관리자가 쓰레기통 상태를 <b>일일이 돌아다니며 확인</b>해야 하는 비효율",
        "잘못된 분리배출 습관으로 인한 <b>재활용률 저하</b>",
        "가득 차기 전에 수거할 <b>정량적 기준의 부재</b>"
      ]},
      {fig:"img/cap-scenario.jpg", cap:"서비스 외형과 사용자 투입 시나리오"}
    ]},
    { t:"시스템 구성", s:"기기 · 서버 · 대시보드", b:[
      {figs:[["img/cap-system.jpg","시스템 구성도 — 라즈베리파이 → MQTT → FastAPI → SQLite / WebSocket → React"],["img/cap-serial.jpg","라즈베리파이 ↔ 아두이노 시리얼 통신 구조"]]},
      {p:"MQTT 토픽을 <b>trash/{device_id}/…</b> 규칙으로 정해, 기기가 늘어나도 서버는 토픽 패턴만 구독하면 되는 구조입니다. 덕분에 기기 단위 서버와 중앙 집계 서버로 나뉘는 2-Tier 모니터링으로 확장할 수 있습니다."}
    ]},
    { t:"데이터 흐름과 DB", s:"무엇을 어떻게 쌓는가", b:[
      {fig:"img/cap-erd.jpg", cap:"SQLite 스키마 — classification_log · device_status", dark:true},
      {list:[
        "<b>classification_log</b> — 기기, 판별 결과(label), 신뢰도(confidence), 수신 시각",
        "<b>device_status</b> — CPU·온도·메모리 사용률과 4개 적재함 적재량(bin_level_*)",
        "라즈베리파이에는 RTC가 없어, 모든 시각은 <b>서버 수신 시점의 KST</b>로 통일해 여러 기기의 로그 순서를 맞췄습니다."
      ]}
    ]},
    { t:"대시보드 구현", s:"제가 맡은 부분", b:[
      {fig:"img/cap-tree.jpg", cap:"대시보드 구조 — 사이드바 · 탭(스테이션 현황 / 실시간 로그) · WebSocket 연결", dark:true},
      {figs:[["img/cap-station.jpg","스테이션 현황 — 구역 → 스테이션, 적재함별 진행 바"],["img/cap-log.jpg","실시간 처리 로그 — 분류 · 상태 · 비움 이벤트"]]},
      {list:[
        "<b>계층형 관리</b> — ‘W17동’ 같은 구역 폴더 아래 여러 스테이션을 묶어 추가·삭제",
        "<b>상태 시각화</b> — 적재량 80% 이상이면 진행 바가 빨갛게 바뀌고 카드 테두리가 점멸",
        "<b>양방향 통신</b> — /ws/trash-bin으로 분류·상태를 받고, 비움 버튼은 { action: \"empty\" } 메시지로 서버에 전송",
        "<b>정합성 처리</b> — 비운 직후 3초간 해당 적재함 갱신을 잠가, 늦게 도착한 상태 메시지가 0%를 덮어쓰지 않게 함"
      ]}
    ]},
    { t:"결과", s:"실제 동작", b:[
      {figs:[["img/cap-motor.jpg","분류 결과에 따른 서보모터 구동과 적재량 보고"],["img/cap-terminal.jpg","라즈베리파이 추론 로그 — Gemini 판별 후 아두이노로 전송"]]},
      {metrics:[["4종","자동 분류 카테고리"],["2-Tier","확장 가능한 모니터링 구조"],["A0","AI융합캡스톤디자인 (6학점)"]]}
    ]},
    { t:"한계와 배운 점", s:"회고", b:[
      {list:[
        "외부 Gemini API에 의존해 네트워크 지연·장애에 약함 → 경량 모델 Fallback, 재시도, 캐싱 검토",
        "연속 투입 시 물리적 병목 → 투입 큐와 게이트 제어로 순서 정합성 보장 필요"
      ]},
      {p:"화면의 숫자 하나도 DB에 쌓인 데이터와 어긋나면 사용자는 시스템을 믿지 않습니다. 늦게 도착한 메시지가 방금 비운 값을 덮어쓰는 문제를 막으며, <b>데이터 정합성이 곧 서비스의 신뢰</b>라는 것을 배웠습니다."}
    ]}
  ]
}
];
