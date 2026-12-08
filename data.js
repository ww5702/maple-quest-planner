window.SEED = [
  {
    "id": "s01",
    "region": "리스항구",
    "tasks": [
      {
        "id": "s01t01",
        "name": "제인과 와일드보어",
        "enabled": true,
        "requires": [],
        "level": 25,
        "npc": "제인",
        "materials": [
          {
            "name": "뿔버섯의 갓",
            "qty": 100,
            "kind": "구매"
          },
          {
            "name": "와일드보어의 송곳니",
            "qty": 80,
            "kind": "구매"
          }
        ],
        "rewards": [
          "무기 주문서 60% (종류 직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s01t02",
        "name": "제인의 첫번째 도전",
        "enabled": true,
        "requires": [
          "s01t01"
        ],
        "level": 40,
        "npc": "제인",
        "materials": [
          {
            "name": "맑은 물",
            "qty": 1,
            "kind": "구매"
          },
          {
            "name": "멜러디의 실험용 개구리",
            "qty": 20,
            "kind": "구매"
          },
          {
            "name": "이상한 느낌의 약",
            "qty": 30,
            "kind": "구매"
          }
        ],
        "rewards": [
          "엘릭서 ×10"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s01t03",
        "name": "제인의 두번째 도전",
        "enabled": true,
        "requires": [
          "s01t02"
        ],
        "level": 40,
        "npc": "제인",
        "materials": [
          {
            "name": "드레이크의 피",
            "qty": 3,
            "kind": "구매"
          },
          {
            "name": "머쉬맘의 포자",
            "qty": 1,
            "kind": "구매"
          },
          {
            "name": "멜러디의 실험용 개구리",
            "qty": 30,
            "kind": "구매"
          },
          {
            "name": "이상한 느낌의 약",
            "qty": 100,
            "kind": "구매"
          }
        ],
        "rewards": [
          "파워 엘릭서 ×15"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s01t04",
        "name": "제인의 마지막 도전",
        "enabled": true,
        "requires": [
          "s01t03"
        ],
        "level": 40,
        "npc": "제인",
        "materials": [
          {
            "name": "용의 가죽",
            "qty": 20,
            "kind": "구매"
          },
          {
            "name": "달의 돌",
            "qty": 1,
            "kind": "구매"
          },
          {
            "name": "고목 나무의 수액",
            "qty": 10,
            "kind": "구매"
          }
        ],
        "rewards": [
          "장갑 공격력 주문서 10%",
          "장갑 공격력 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s02",
    "region": "커닝시티",
    "tasks": [
      {
        "id": "s02t01",
        "name": "정체불명 그녀의 부탁 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s03",
    "region": "헤네시스",
    "tasks": [
      {
        "id": "s03t01",
        "name": "제이에게 고서 퀘스트 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "제이",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "헤네시스에서 제이에게 퀘스트를 먼저 받습니다. 상자는 여기서 캐지 않습니다. 이후 엘리니아 하인즈의 집에서 상자를 획득합니다.",
        "status": "user"
      },
      {
        "id": "s03t03",
        "name": "피아와 파란버섯",
        "enabled": true,
        "requires": [],
        "level": 20,
        "npc": "피아",
        "materials": [
          {
            "name": "파란버섯의 갓",
            "qty": 40,
            "kind": "구매"
          },
          {
            "name": "초록버섯의 갓",
            "qty": 40,
            "kind": "구매"
          }
        ],
        "rewards": [
          "투구 방어력 주문서 10%",
          "투구 방어력 주문서 60%",
          "투구 방어력 주문서 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s03t04",
        "name": "브루스 버섯연구 (악어 선행)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s03t05",
        "name": "장로 스탄의 편지 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s04",
    "region": "페리온",
    "tasks": [
      {
        "id": "s04t01",
        "name": "이안: 스텀프는 무서워 (악어 선행)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s04t02",
        "name": "유적 발굴단의 공고문",
        "enabled": true,
        "requires": [],
        "level": 60,
        "npc": "유적발굴단 게시판",
        "materials": [
          {
            "name": "갈비뼈",
            "qty": 60,
            "kind": "동선 획득"
          },
          {
            "name": "골반뼈",
            "qty": 40,
            "kind": "동선 획득"
          },
          {
            "name": "말 머리뼈",
            "qty": 20,
            "kind": "동선 획득"
          }
        ],
        "rewards": [
          "직업별 무기 주문서 10% (직접 입력)"
        ],
        "kills": "스켈레톤 장교 100 / 지휘관 40 / 사병 200",
        "meso": 0,
        "rewardMode": "choice",
        "note": "",
        "status": "source"
      },
      {
        "id": "s04t03",
        "name": "와일드보어의 땅: 송곳니 조금 + 깨진 거울조각 확보",
        "enabled": true,
        "requires": [
          "s02t01"
        ],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s05",
    "region": "슬리피우드",
    "tasks": [
      {
        "id": "s05t01",
        "name": "커즈아이 99마리 퀘스트 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s06",
    "region": "엘리니아",
    "tasks": [
      {
        "id": "s06t01",
        "name": "하인즈의 집에서 상자 캐기",
        "enabled": true,
        "requires": [
          "s03t01"
        ],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "선행: 헤네시스에서 제이에게 고서 퀘스트 수락. 엘리니아 하인즈의 집으로 이동해 상자를 캡니다.",
        "status": "user"
      },
      {
        "id": "s06t02",
        "name": "새로운 세계로",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "요정 윙",
        "materials": [
          {
            "name": "켈벨로스의 눈물",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s06t03",
        "name": "북쪽숲3: 커즈아이 99마리 처치",
        "enabled": true,
        "requires": [
          "s05t01"
        ],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s06t04",
        "name": "페어리의 더듬이 1개 획득",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s07",
    "region": "슬리피우드",
    "tasks": [
      {
        "id": "s07t01",
        "name": "오염된 던전! 2-커즈아이 완료",
        "enabled": true,
        "requires": [
          "s06t03"
        ],
        "level": 30,
        "npc": "커즈아이 수배표지판",
        "materials": [],
        "rewards": [
          "무기 주문서 60% (종류 직접 입력)",
          "황혼의 이슬 ×3",
          "새벽의 이슬 ×3",
          "순록의 우유 ×5"
        ],
        "kills": "커즈아이 99마리",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s08",
    "region": "오르비스",
    "tasks": [
      {
        "id": "s08t01",
        "name": "네로의 목걸이",
        "enabled": true,
        "requires": [],
        "level": 33,
        "npc": "에릭손",
        "materials": [
          {
            "name": "금방울",
            "qty": 1,
            "kind": "구매"
          },
          {
            "name": "빨간 리본끈",
            "qty": 1,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s08t02",
        "name": "네로를 지켜라",
        "enabled": true,
        "requires": [
          "s08t01"
        ],
        "level": 35,
        "npc": "에릭손",
        "materials": [
          {
            "name": "단단한 뿔",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "펫장비 이동속도 주문서 10%",
          "펫장비 이동속도 주문서 60%"
        ],
        "kills": "주니어 샐리온·라이오너·그류핀 각 50마리",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s08t03",
        "name": "리사의 소개",
        "enabled": true,
        "requires": [],
        "level": 60,
        "npc": "리사",
        "materials": [
          {
            "name": "리사의 소개장",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s08t04",
        "name": "요정 윙 → 크리엘 (새로운 세계로 완료)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s08t05",
        "name": "외로운 봉달이",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "봉달이",
        "materials": [
          {
            "name": "주니어 페페의 물고기",
            "qty": 600,
            "kind": "구매"
          }
        ],
        "rewards": [
          "펫장비 이동속도 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "후속 먹이사냥 포함 여부 및 세부 조건 확인 필요. 기존 대화에서 물고기 600개 확인됨.",
        "status": "partial"
      },
      {
        "id": "s08t06",
        "name": "요정의 뿔피리",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "리사",
        "materials": [
          {
            "name": "단단한 뿔",
            "qty": 80,
            "kind": "구매"
          },
          {
            "name": "뻣뻣한 깃털",
            "qty": 15,
            "kind": "구매"
          },
          {
            "name": "동물의 가죽",
            "qty": 5,
            "kind": "구매"
          }
        ],
        "rewards": [
          "뿔피리",
          "블루 문",
          "만병통치약 ×10"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s08t07",
        "name": "리사의 특수치료제 Ⅱ",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "리사",
        "materials": [
          {
            "name": "주황 포션",
            "qty": 40,
            "kind": "구매"
          },
          {
            "name": "파란 포션",
            "qty": 20,
            "kind": "구매"
          },
          {
            "name": "해독제",
            "qty": 1,
            "kind": "구매"
          },
          {
            "name": "페어리의 더듬이",
            "qty": 1,
            "kind": "동선 획득"
          }
        ],
        "rewards": [
          "펫장비 이동속도 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s08t08",
        "name": "바다의 풍경 수락 → 아쿠아 뮤즈",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s09",
    "region": "엘나스",
    "tasks": [
      {
        "id": "s09t01",
        "name": "찰리중사의 행방 (폭스상사)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s09t02",
        "name": "샤모스 (만지 연계) 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s09t03",
        "name": "스카두르의 새로운 모피",
        "enabled": true,
        "requires": [
          "s08t03"
        ],
        "level": 60,
        "npc": "스카두르",
        "materials": [
          {
            "name": "사파이어의 원석",
            "qty": 50,
            "kind": "구매"
          },
          {
            "name": "예티의 뿔",
            "qty": 80,
            "kind": "구매"
          },
          {
            "name": "헥터의 꼬리",
            "qty": 250,
            "kind": "구매"
          },
          {
            "name": "화이트팽의 꼬리",
            "qty": 250,
            "kind": "구매"
          }
        ],
        "rewards": [
          "전신 갑옷 방어력 주문서 60%",
          "전신 갑옷 민첩 주문서 60%",
          "전신 갑옷 행운 주문서 60%",
          "전신 갑옷 지력 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s10",
    "region": "아쿠아리움",
    "tasks": [
      {
        "id": "s10t01",
        "name": "나누크의 요리재료",
        "enabled": true,
        "requires": [],
        "level": 95,
        "npc": "나누크",
        "materials": [
          {
            "name": "냉동포장 샥스핀",
            "qty": 80,
            "kind": "구매"
          },
          {
            "name": "먹물병",
            "qty": 150,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s10t02",
        "name": "뮤즈의 요리",
        "enabled": true,
        "requires": [],
        "level": 95,
        "npc": "뮤즈",
        "materials": [
          {
            "name": "뮤즈의 요리",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "장갑 공격력 주문서 10%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "나누크 연계. 실제 완료 시점은 게임에서 확인.",
        "status": "source"
      },
      {
        "id": "s10t03",
        "name": "아쿠아로드 사진첩: 뮤즈 → 알케스터",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s10t04",
        "name": "눈송이 퀘스트 수락 → 엘나스 (마귀)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s11",
    "region": "엘나스",
    "tasks": [
      {
        "id": "s11t01",
        "name": "눈의 결정1: 오르비스탑 2층 눈송이",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "알케스터",
        "materials": [
          {
            "name": "눈송이 결정",
            "qty": 100,
            "kind": "동선 획득"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s11t02",
        "name": "1층에서 눈결정의 마법구",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s12",
    "region": "오르비스",
    "tasks": [
      {
        "id": "s12t01",
        "name": "찰리중사의 부탁",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "찰리중사",
        "materials": [
          {
            "name": "오리할콘",
            "qty": 2,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s12t02",
        "name": "브라보하사의 행방 → 엘나스",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s13",
    "region": "엘나스",
    "tasks": [
      {
        "id": "s13t01",
        "name": "눈의 결정2 완료",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "알케스터",
        "materials": [
          {
            "name": "눈결정의 마법구",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "아쿠아로드 사진첩"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s13t02",
        "name": "브라보하사의 부탁",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "브라보하사",
        "materials": [
          {
            "name": "아다만티움",
            "qty": 2,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s13t03",
        "name": "이지병장의 행방 수락 → 아쿠아",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s14",
    "region": "아쿠아리움",
    "tasks": [
      {
        "id": "s14t01",
        "name": "뮤즈 → 알케스터 연계 완료",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s14t02",
        "name": "오르비스 경유 → 루디브리엄",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s15",
    "region": "루디브리엄",
    "tasks": [
      {
        "id": "s15t01",
        "name": "에오스탑 청소 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s15t02",
        "name": "장난감 병정의 호두",
        "enabled": true,
        "requires": [],
        "level": 25,
        "npc": "장난감병정 델브",
        "materials": [
          {
            "name": "맛있는 호두",
            "qty": 20,
            "kind": "구매"
          }
        ],
        "rewards": [
          "직업별 신발 (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s15t03",
        "name": "라츠 처치 → 마귀",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s15t04",
        "name": "에오스탑 청소 완료 및 깊은곳 청소 수락",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "마르셀",
        "materials": [],
        "rewards": [
          "주황 포션 알약 ×50",
          "파란 포션 알약 ×50"
        ],
        "kills": "라츠 50마리",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s15t05",
        "name": "인형의 집",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s15t06",
        "name": "망가진 시계탑",
        "enabled": true,
        "requires": [],
        "level": 33,
        "npc": "장난감병정 올슨",
        "materials": [
          {
            "name": "시계추",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s15t07",
        "name": "괘종시계 퀘스트 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s15t08",
        "name": "내려가며 블랙 라츠·트릭스터 처치, 93층 거미",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s15t09",
        "name": "마귀 → 에오스탑 깊은곳 청소 완료 및 외부 청소 수락",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "마르셀",
        "materials": [],
        "rewards": [
          "하얀 포션 알약 ×50",
          "마나 엘릭서 알약 ×50"
        ],
        "kills": "트릭스터 40 / 블랙 라츠 40",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s15t10",
        "name": "시계추 배달 완료 (가면서 시길2 고서 획득)",
        "enabled": true,
        "requires": [],
        "level": 33,
        "npc": "괘종시계",
        "materials": [],
        "rewards": [
          "무기 주문서 60% (종류 직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "choice",
        "note": "",
        "status": "source"
      },
      {
        "id": "s15t11",
        "name": "마귀 → 티군 완료",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s15t12",
        "name": "에오스탑 외부 청소 (58층, 6층) → 지방본",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s16",
    "region": "지구방위본부",
    "tasks": [
      {
        "id": "s16t01",
        "name": "사령실: 장로 스탄의 편지 완료",
        "enabled": true,
        "requires": [],
        "level": 10,
        "npc": "장로 스탄 / 사령실",
        "materials": [
          {
            "name": "봉인된 편지",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 7500,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s16t02",
        "name": "신형 로봇의 설계도: 철이·김박사",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "김박사",
        "materials": [
          {
            "name": "설계도",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s16t03",
        "name": "어둠의 크리스탈 원석 (마에스터)",
        "enabled": true,
        "requires": [],
        "level": 31,
        "npc": "마에스터 장군",
        "materials": [
          {
            "name": "빛을 잃은 크리스탈",
            "qty": 20,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 13000,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s16t04",
        "name": "활성화 2번 → 루디",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s17",
    "region": "루디브리엄",
    "tasks": [
      {
        "id": "s17t01",
        "name": "에오스탑 외부 청소 완료 및 위협 수락",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "마르셀",
        "materials": [],
        "rewards": [
          "엘릭서 ×50"
        ],
        "kills": "핑크세이버 25 / 트위터 25",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s17t02",
        "name": "내려가며 북토끼 미던 (89)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s17t03",
        "name": "킹블록골렘 (8층) → 지방본",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s18",
    "region": "지구방위본부",
    "tasks": [
      {
        "id": "s18t01",
        "name": "힘의 원천은? (마에스터)",
        "enabled": true,
        "requires": [],
        "level": 31,
        "npc": "마에스터 장군",
        "materials": [
          {
            "name": "외계인 그레이의 문서",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 15000,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t02",
        "name": "어둠의 힘 소멸 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s18t03",
        "name": "철이와의 만남 (격납고1)",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "철이",
        "materials": [
          {
            "name": "우주 식량",
            "qty": 20,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t04",
        "name": "훈이와의 만남 (로스웰초원3)",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "훈이",
        "materials": [
          {
            "name": "레이저 총",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "사령실 워프 캡슐 ×7"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t05",
        "name": "건이와의 만남 (로스웰초원5)",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "건이",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 12000,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t06",
        "name": "훈이의 이 통증 (로스웰초원3)",
        "enabled": true,
        "requires": [],
        "level": 31,
        "npc": "훈이",
        "materials": [
          {
            "name": "통증 완화제",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "펫장비 이동속도 주문서 60% ×3"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t07",
        "name": "마귀 → 쿨란초원1 메소레인저 블랙",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s18t08",
        "name": "그레이 퇴치",
        "enabled": true,
        "requires": [],
        "level": 37,
        "npc": "메소레인저 블랙",
        "materials": [],
        "rewards": [
          "마나 엘릭서 알약 ×100"
        ],
        "kills": "바나드 그레이 25",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t09",
        "name": "원로 그레이의 퇴치",
        "enabled": true,
        "requires": [],
        "level": 43,
        "npc": "메소레인저 블랙",
        "materials": [
          {
            "name": "노트",
            "qty": 3,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 25000,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s18t10",
        "name": "제타 레티큘란의 역사 → 루디",
        "enabled": true,
        "requires": [],
        "level": 45,
        "npc": "메소레인저 블랙",
        "materials": [
          {
            "name": "바나드 그레이의 세포",
            "qty": 1,
            "kind": "퀘스트 전용"
          },
          {
            "name": "제타 그레이의 세포",
            "qty": 1,
            "kind": "퀘스트 전용"
          },
          {
            "name": "울트라 그레이의 세포",
            "qty": 1,
            "kind": "퀘스트 전용"
          },
          {
            "name": "원로 그레이의 세포",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "직업별 무기 주문서 10% (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "choice",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s19",
    "region": "루디브리엄",
    "tasks": [
      {
        "id": "s19t01",
        "name": "에오스탑의 위협 완료 및 평화 수락",
        "enabled": true,
        "requires": [],
        "level": 35,
        "npc": "마르셀",
        "materials": [],
        "rewards": [
          "무기 주문서 60% (종류 직접 입력)"
        ],
        "kills": "킹 블록골렘 12 / 블록골렘 20",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s19t02",
        "name": "내려가며 북토끼 (89)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s19t03",
        "name": "롬바드 (8층) → 지방본",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s20",
    "region": "지구방위본부",
    "tasks": [
      {
        "id": "s20t01",
        "name": "어둠의 힘 소멸 완료",
        "enabled": true,
        "requires": [],
        "level": 31,
        "npc": "마에스터 장군",
        "materials": [
          {
            "name": "빛을 잃은 크리스탈",
            "qty": 30,
            "kind": "구매"
          },
          {
            "name": "어둠의 크리스탈 원석",
            "qty": 10,
            "kind": "구매"
          }
        ],
        "rewards": [
          "전신 갑옷 주문서 (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "사이트 보상 이미지와 설명의 확률 종류 불일치. 실제 주문서 입력.",
        "status": "partial"
      },
      {
        "id": "s20t02",
        "name": "김박사: 중요한 로봇부품 → 루디",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s21",
    "region": "루디브리엄",
    "tasks": [
      {
        "id": "s21t01",
        "name": "에오스탑의 평화 완료",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "마르셀",
        "materials": [],
        "rewards": [
          "장갑 공격력 주문서 10%",
          "장갑 공격력 주문서 60%"
        ],
        "kills": "롬바드 1마리",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s21t02",
        "name": "정비 부품의 행방: 조교 챙 (1구역 1부품, 루디캡슐) → 오르비스",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "조교 챙",
        "materials": [
          {
            "name": "기계 부품",
            "qty": 10,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "신발 점프력 주문서 10%",
          "신발 점프력 주문서 60%",
          "신발 이동속도 주문서 10%",
          "신발 이동속도 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s22",
    "region": "오르비스",
    "tasks": [
      {
        "id": "s22t01",
        "name": "크리엘 도와주기 완료",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "요정 크리엘",
        "materials": [
          {
            "name": "단단한 뿔",
            "qty": 200,
            "kind": "구매"
          },
          {
            "name": "빈 물약병",
            "qty": 20,
            "kind": "구매"
          },
          {
            "name": "네펜데스의 씨앗",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "무기 주문서 60% (종류 직접 입력)",
          "장갑 공격력 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s22t02",
        "name": "바다의 풍경 : 크리엘의 제안 완료",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "요정 크리엘",
        "materials": [
          {
            "name": "아쿠아로드 사진첩",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "신발 점프력 주문서 10%",
          "신발 점프력 주문서 60%",
          "신발 이동속도 주문서 10%",
          "신발 이동속도 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s22t03",
        "name": "이지병장의 부탁 (906)",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "이지병장",
        "materials": [
          {
            "name": "사파이어",
            "qty": 2,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s22t04",
        "name": "폭스상사에게 돌아가기 수락 → 빅토리아",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s23",
    "region": "헤네시스",
    "tasks": [
      {
        "id": "s23t01",
        "name": "이안찾기 완료",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s24",
    "region": "페리온",
    "tasks": [
      {
        "id": "s24t01",
        "name": "만지 퀘스트",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s24t02",
        "name": "악어퇴치1 수락",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s25",
    "region": "커닝시티",
    "tasks": [
      {
        "id": "s25t01",
        "name": "악어퇴치1 (페리온 이안 왕복)",
        "enabled": true,
        "requires": [],
        "level": 52,
        "npc": "이얀",
        "materials": [
          {
            "name": "주니어 네키의 가죽",
            "qty": 20,
            "kind": "동선 획득"
          }
        ],
        "rewards": [
          "직업별 무기 주문서 10% (직접 입력)"
        ],
        "kills": "주니어 네키 40 / 리게이터 250",
        "meso": 0,
        "rewardMode": "choice",
        "note": "",
        "status": "source"
      },
      {
        "id": "s25t02",
        "name": "악어퇴치2 (페리온 이안 왕복)",
        "enabled": true,
        "requires": [],
        "level": 52,
        "npc": "이얀",
        "materials": [
          {
            "name": "크로코의 가죽",
            "qty": 50,
            "kind": "동선 획득"
          }
        ],
        "rewards": [
          "망토 힘 주문서 60%",
          "망토 지력 주문서 60%",
          "망토 민첩 주문서 60%",
          "망토 행운 주문서 60%"
        ],
        "kills": "크로코 120",
        "meso": 0,
        "rewardMode": "choice",
        "note": "",
        "status": "source"
      },
      {
        "id": "s25t03",
        "name": "수바니의 유산 - 발견 (뉴 리프 시티)",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "존 바리케이드",
        "materials": [],
        "rewards": [
          "장갑 공격력 주문서 60%"
        ],
        "kills": "킬라 비비 50 / 마이티 메이플 이터 30 / 파이어 터스크 40",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s25t04",
        "name": "정체불명 그녀의 부탁 완료",
        "enabled": true,
        "requires": [
          "s04t03"
        ],
        "level": 25,
        "npc": "정체불명의 그녀",
        "materials": [
          {
            "name": "깨진 거울조각",
            "qty": 20,
            "kind": "동선 획득"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s25t05",
        "name": "정체불명 그녀의 정체 (허망)",
        "enabled": true,
        "requires": [
          "s25t04"
        ],
        "level": 25,
        "npc": "정체불명의 그녀",
        "materials": [
          {
            "name": "죽은 자의 부적",
            "qty": 100,
            "kind": "구매"
          }
        ],
        "rewards": [
          "허름한 망토"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s26",
    "region": "쇼와·카에데성",
    "tasks": [
      {
        "id": "s26t01",
        "name": "헤네시스 세계여행 → 쇼와",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s26t02",
        "name": "사쿠라와 곰 인형",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "사쿠라",
        "materials": [
          {
            "name": "곰인형의 솜뭉치",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "완드 마력 주문서 10%",
          "스태프 마력 주문서 10%",
          "방어구 방어력 주문서 10% (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t03",
        "name": "사쿠라, 고양이와 비 구슬",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "상처투성이 고양이",
        "materials": [
          {
            "name": "펫의 먹이",
            "qty": 1,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t04",
        "name": "사쿠라, 고양이와 비 구슬 2",
        "enabled": true,
        "requires": [
          "s26t03"
        ],
        "level": 40,
        "npc": "두목 고양이",
        "materials": [
          {
            "name": "통닭",
            "qty": 300,
            "kind": "구매"
          }
        ],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "퀴즈 정답 미검증",
        "status": "source"
      },
      {
        "id": "s26t05",
        "name": "사쿠라, 고양이와 비 구슬 3",
        "enabled": true,
        "requires": [
          "s26t04"
        ],
        "level": 40,
        "npc": "두목 고양이",
        "materials": [
          {
            "name": "비 구슬",
            "qty": 1,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "신발 점프력 주문서 60%",
          "투구 체력 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t06",
        "name": "사쿠라와 물개 인형",
        "enabled": true,
        "requires": [],
        "level": 45,
        "npc": "사쿠라",
        "materials": [
          {
            "name": "아기 물개 인형",
            "qty": 200,
            "kind": "구매"
          }
        ],
        "rewards": [
          "장갑 공격력 주문서 10%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t07",
        "name": "우미의 채소 장아찌",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [
          {
            "name": "딥 버푼의 돌조각",
            "qty": 80,
            "kind": "구매"
          }
        ],
        "rewards": [
          "신발 민첩성 주문서 10%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "이전 대화에서 정리된 후보값. 현재 출처의 기본 목록에서 재검증하지 못했으므로 구매 전 확인.",
        "status": "partial"
      },
      {
        "id": "s26t08",
        "name": "마귀 → 카에데성",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s26t09",
        "name": "천하를 돕는 운정",
        "enabled": true,
        "requires": [],
        "level": 80,
        "npc": "안즈 공주",
        "materials": [
          {
            "name": "레쉬의 털뭉치",
            "qty": 500,
            "kind": "구매"
          },
          {
            "name": "다크 레쉬의 털뭉치",
            "qty": 500,
            "kind": "구매"
          }
        ],
        "rewards": [
          "망토 주문서 10% (직접 입력)",
          "망토 주문서 60% (직접 입력)",
          "망토 주문서 100% (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t10",
        "name": "매부리와 시라누이",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [
          {
            "name": "산삼 달인물",
            "qty": 50,
            "kind": "구매"
          },
          {
            "name": "도라지",
            "qty": 50,
            "kind": "구매"
          },
          {
            "name": "밀짚 나막신",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "전신 갑옷 민첩 주문서 10% / 60% / 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "이전 대화에서 정리된 후보값. 현재 출처의 기본 목록에서 재검증하지 못했으므로 구매 전 확인.",
        "status": "partial"
      },
      {
        "id": "s26t11",
        "name": "힘내라 사스케",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [
          {
            "name": "주니어페페 인형 열쇠고리",
            "qty": 50,
            "kind": "구매"
          },
          {
            "name": "예티 인형 열쇠고리",
            "qty": 50,
            "kind": "구매"
          },
          {
            "name": "인형뽑기 기계인형",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "삼각김밥"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "이전 대화에서 정리된 후보값. 현재 출처의 기본 목록에서 재검증하지 못했으므로 구매 전 확인.",
        "status": "partial"
      },
      {
        "id": "s26t12",
        "name": "졸리다 사스케",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [
          {
            "name": "루팡 인형",
            "qty": 6,
            "kind": "구매"
          },
          {
            "name": "좀비테니 인형",
            "qty": 6,
            "kind": "구매"
          }
        ],
        "rewards": [
          "펫장비 이동속도 주문서 10% / 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "이전 대화에서 정리된 후보값. 현재 출처의 기본 목록에서 재검증하지 못했으므로 구매 전 확인.",
        "status": "partial"
      },
      {
        "id": "s26t13",
        "name": "지지마 사스케 (원문: 자지마)",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [
          {
            "name": "주니어 페페의 물고기",
            "qty": 600,
            "kind": "구매"
          },
          {
            "name": "스노클",
            "qty": 2,
            "kind": "구매"
          }
        ],
        "rewards": [
          "펫 장비 주문서"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "이전 대화에서 정리된 후보값. 현재 출처의 기본 목록에서 재검증하지 못했으므로 구매 전 확인.",
        "status": "partial"
      },
      {
        "id": "s26t14",
        "name": "우스케의 고민",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [
          {
            "name": "장난감 새끼오리",
            "qty": 100,
            "kind": "구매"
          },
          {
            "name": "원로 그레이의 표식",
            "qty": 30,
            "kind": "구매"
          },
          {
            "name": "고양이 인형",
            "qty": 10,
            "kind": "구매"
          },
          {
            "name": "아기 물개 인형",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "창 공격력 주문서 10% / 60%",
          "파워 엘릭서 ×5"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "이전 대화에서 정리된 후보값. 현재 출처의 기본 목록에서 재검증하지 못했으므로 구매 전 확인.",
        "status": "partial"
      },
      {
        "id": "s26t15",
        "name": "이상, 인정, 도움!",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "아오이",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t16",
        "name": "동료, 협력, 실력 테스트?!",
        "enabled": true,
        "requires": [
          "s26t15"
        ],
        "level": 50,
        "npc": "나가레",
        "materials": [
          {
            "name": "쿠노이치 수리검",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "신발 민첩성 주문서 10%",
          "신발 민첩성 주문서 60%",
          "신발 민첩성 주문서 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t17",
        "name": "자네도 한 배를 탔군...1",
        "enabled": true,
        "requires": [],
        "level": 30,
        "npc": "카에데야",
        "materials": [
          {
            "name": "중급닌자의 독침",
            "qty": 100,
            "kind": "구매"
          }
        ],
        "rewards": [
          "투구 체력 주문서 10%",
          "투구 체력 주문서 60%",
          "투구 체력 주문서 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t18",
        "name": "자네도 한 배를 탔군...2",
        "enabled": true,
        "requires": [
          "s26t17"
        ],
        "level": 60,
        "npc": "카에데야",
        "materials": [
          {
            "name": "부러진 사슴 뿔",
            "qty": 100,
            "kind": "구매"
          }
        ],
        "rewards": [
          "귀 장식 지력 주문서 10%",
          "귀 장식 지력 주문서 60%",
          "귀 장식 지력 주문서 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t19",
        "name": "정보, 수집, 어떤 사람?!",
        "enabled": false,
        "requires": [],
        "level": 60,
        "npc": "매부리",
        "materials": [
          {
            "name": "닌자두목의 비법서",
            "qty": 50,
            "kind": "구매"
          },
          {
            "name": "갑주무사의 갑옷 조각",
            "qty": 1,
            "kind": "구매"
          }
        ],
        "rewards": [
          "신발 점프력 주문서 10%",
          "신발 점프력 주문서 60%",
          "신발 점프력 주문서 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t20",
        "name": "성 아래에 핀 그림자 꽃",
        "enabled": false,
        "requires": [],
        "level": 100,
        "npc": "안즈 공주",
        "materials": [
          {
            "name": "여두목의 빗",
            "qty": 1,
            "kind": "구매"
          }
        ],
        "rewards": [
          "장갑 공격력 주문서 10%",
          "장갑 공격력 주문서 60%",
          "장갑 공격력 주문서 100%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s26t21",
        "name": "헤네시스로 이동",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "s27",
    "region": "헤네시스",
    "tasks": [
      {
        "id": "s27t01",
        "name": "어둠 속의 봉제인형 수락 → 엘나스",
        "enabled": true,
        "requires": [],
        "level": 55,
        "npc": "제이",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s28",
    "region": "엘나스",
    "tasks": [
      {
        "id": "s28t01",
        "name": "좀비 잡기",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s28t02",
        "name": "샤모스 퀘스트 완료",
        "enabled": true,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      },
      {
        "id": "s28t03",
        "name": "폭스상사에게 돌아가기 완료 → 루디",
        "enabled": true,
        "requires": [],
        "level": 40,
        "npc": "폭스상사",
        "materials": [
          {
            "name": "고대문서 조각",
            "qty": 3,
            "kind": "퀘스트 전용"
          }
        ],
        "rewards": [
          "신발 점프력 주문서 10%",
          "신발 점프력 주문서 60%",
          "신발 이동속도 주문서 10%",
          "신발 이동속도 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "사이트 NPC 표시는 이지병장, 완료 위치는 작성 동선 기준으로 폭스상사. 게임 확인 필요.",
        "status": "partial"
      }
    ]
  },
  {
    "id": "s29",
    "region": "루디브리엄",
    "tasks": [
      {
        "id": "s29t01",
        "name": "어둠 속의 봉제인형 2 (보좌관 티군) → 빅토리아",
        "enabled": true,
        "requires": [],
        "level": 55,
        "npc": "보좌관 티군",
        "materials": [
          {
            "name": "좀비테니 인형",
            "qty": 100,
            "kind": "구매"
          }
        ],
        "rewards": [
          "방어구 주문서 10% (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s30",
    "region": "헤네시스·쇼와",
    "tasks": [
      {
        "id": "s30t01",
        "name": "어둠에 빼앗긴 영혼",
        "enabled": true,
        "requires": [],
        "level": 70,
        "npc": "제이",
        "materials": [
          {
            "name": "자유로운 영혼",
            "qty": 100,
            "kind": "동선 획득"
          }
        ],
        "rewards": [
          "전신/장갑/하의/신발/망토 주문서 10% (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s30t02",
        "name": "영혼의 행방",
        "enabled": true,
        "requires": [],
        "level": 90,
        "npc": "제이",
        "materials": [],
        "rewards": [
          "엘릭서"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s30t03",
        "name": "꼭두각시 (쇼와)",
        "enabled": true,
        "requires": [],
        "level": 90,
        "npc": "사쿠라",
        "materials": [],
        "rewards": [
          "엘릭서"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "fixed",
        "note": "",
        "status": "source"
      },
      {
        "id": "s30t04",
        "name": "건드려버린 마음 (헤네시스)",
        "enabled": true,
        "requires": [],
        "level": 90,
        "npc": "제이",
        "materials": [
          {
            "name": "봉인된 테니인형",
            "qty": 100,
            "kind": "구매"
          },
          {
            "name": "속박의 굴레",
            "qty": 100,
            "kind": "구매"
          }
        ],
        "rewards": [
          "10% 주문서 (직접 입력)"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s30t05",
        "name": "해방의 빛 (쇼와) → 리프레",
        "enabled": true,
        "requires": [],
        "level": 90,
        "npc": "사쿠라",
        "materials": [],
        "rewards": [
          "10% 주문서 (직접 입력)"
        ],
        "kills": "",
        "meso": 10000,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      }
    ]
  },
  {
    "id": "s31",
    "region": "리프레",
    "tasks": [
      {
        "id": "s31t01",
        "name": "팜의 부탁",
        "enabled": true,
        "requires": [],
        "level": 78,
        "npc": "팜",
        "materials": [
          {
            "name": "헹키의 팬플룻",
            "qty": 50,
            "kind": "구매"
          }
        ],
        "rewards": [
          "신발 점프력 주문서 10%",
          "신발 점프력 주문서 60%",
          "신발 이동속도 주문서 10%",
          "신발 이동속도 주문서 60%"
        ],
        "kills": "",
        "meso": 0,
        "rewardMode": "random",
        "note": "",
        "status": "source"
      },
      {
        "id": "s31t02",
        "name": "쿠모의 부탁",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "사용자 작성 동선. 상세 조건·보상 미확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x01",
    "region": "슬리피우드 (보류)",
    "tasks": [
      {
        "id": "x01t01",
        "name": "사비트라마의 살빼는 약 만들기",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x02",
    "region": "엘리니아 (보류)",
    "tasks": [
      {
        "id": "x02t01",
        "name": "요정 로웬과 저주받은 인형",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x03",
    "region": "페리온 (보류)",
    "tasks": [
      {
        "id": "x03t01",
        "name": "‘돼지와 함께 춤을’의 새집 짓기",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x04",
    "region": "오르비스 (보류)",
    "tasks": [
      {
        "id": "x04t01",
        "name": "오르비스의 위기",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x05",
    "region": "오르비스 (보류)",
    "tasks": [
      {
        "id": "x05t01",
        "name": "스피루나의 고민",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x06",
    "region": "루디브리엄 (보류)",
    "tasks": [
      {
        "id": "x06t01",
        "name": "코린의 기억",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x07",
    "region": "헬리오스탑 (보류)",
    "tasks": [
      {
        "id": "x07t01",
        "name": "미네르바 여신의 기록",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x08",
    "region": "중국 상해 (보류)",
    "tasks": [
      {
        "id": "x08t01",
        "name": "비밀임무(지네퀘)",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x09",
    "region": "무릉 (보류)",
    "tasks": [
      {
        "id": "x09t01",
        "name": "바다의 무법자",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x10",
    "region": "무릉 (보류)",
    "tasks": [
      {
        "id": "x10t01",
        "name": "해적 퇴치",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x11",
    "region": "무릉 (보류)",
    "tasks": [
      {
        "id": "x11t01",
        "name": "빨간코 해적단 소탕 작전",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x12",
    "region": "백초마을 (보류)",
    "tasks": [
      {
        "id": "x12t01",
        "name": "모자란 약재 구하기",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x13",
    "region": "아쿠아로드 (보류)",
    "tasks": [
      {
        "id": "x13t01",
        "name": "막혀버린 바닷길",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  },
  {
    "id": "x14",
    "region": "버섯신사 (보류)",
    "tasks": [
      {
        "id": "x14t01",
        "name": "블루머쉬맘 퇴치",
        "enabled": false,
        "requires": [],
        "level": 0,
        "npc": "",
        "materials": [],
        "rewards": [],
        "kills": "",
        "meso": 0,
        "rewardMode": "unknown",
        "note": "기존 보상 목록에서 제외한 퀘스트. 활성화 전 정보와 삽입 위치 확인.",
        "status": "pending"
      }
    ]
  }
];
