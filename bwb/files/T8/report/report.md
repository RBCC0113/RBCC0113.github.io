# MotherGoose T8 (HW03 BWB · joined wing)

날개폭 3.0 m, 6.8 kg BWB + joined rear wing + EDF.

| 항목 | 값 | 출처 |
|---|---|---|
| 질량 / CG | 6.8 kg / x 0.78 m | HW03 해석 조건 |
| S / b / MAC | 0.888 m² / 2.988 m / 0.655 m | XFLR5 xml (Mint VLM 기준값) |
| 종 방향 표 | xfl polar @492382 V=16.0 | .xfl 기체 polar (Type 1 점성) |
| CLα XFLR5 / Mint VLM | 0.0763 / 0.0766 /° | plants.xflr5 검증 |
| Cmα XFLR5 / Mint VLM | -0.0148 / -0.0147 /° | plants.xflr5 검증 |
| 가로·방향, 회전, 조종 미계수 | Mint VLM | plants.xflr5 |
| 추력 | 35 N | T7과 같은 EDF (가정) |

## 가정과 한계

- MotherGoose T7의 다음 판(T8, HW03 최종). 평면 투영 길이를 바로잡은 형상, joined rear wing + 윙렛.
- 관성, 조종면 범위, 추력, CLmax 0.9는 T7 패키지와 같은 가정이다.
- XFLR5에서 rear wing과 주익은 실제로 이어지지 않은 근접 면이라 접합부 국부 하중은 신뢰도가 낮다.
- 확인 필요: Mint VLM의 가로·방향 미계수가 Cnβ 0.0035, Clβ -0.319, CYβ -1.05로 T7 패키지(0.035, −0.069, −0.31)와 크게 다르다(상반각 −28° rear wing과 윙렛의 옆면적 영향으로 보임). 비행 전에 XFLR5 안정 해석이나 VSPAERO β 스윕으로 확인한다.
