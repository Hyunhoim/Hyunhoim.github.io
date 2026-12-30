export const categories = ['Research','Paper Reviews','Fundamentals','Projects','Experiments'] as const
export const intro = {
  Research: ['산업 특화 언어모델에 관한 연구 질문과 학술 활동', '산업 데이터를 학습한 모델이 새로운 업무에 얼마나 잘 적응하는지, 기존 지식을 얼마나 유지하는지에 관심이 있습니다.', 'Domain Adaptation · Post-training · Reliability'],
  'Paper Reviews': ['논문의 핵심 아이디어와 실험 결과, 읽고 남은 질문', '논문이 풀고자 한 문제에서 출발해 저자들이 선택한 방법과 실험 근거를 살펴봅니다. 주요 수식은 작은 예제로 풀어 봅니다.', 'Transformers · Language Models · AI Agents'],
  Fundamentals: ['수학과 컴퓨터과학에서 시작하는 딥러닝 기초', '모델을 이해하는 데 필요한 수학과 알고리즘을 정리합니다. 수식이 코드에서 어떤 연산으로 이어지는지 짚어 봅니다.', 'Linear Algebra · Probability · PyTorch'],
  Projects: ['아이디어를 실제 서비스로 옮기는 과정과 설계 결정', '프로젝트가 해결하려는 문제와 구현 과정에서 마주친 제약을 소개합니다. 모델과 소프트웨어의 역할을 어떻게 나눴는지 기록합니다.', 'LLM Applications · Retrieval · System Design'],
  Experiments: ['작은 가설을 세우고 직접 검증한 실험 기록', '한 번에 한 가지 조건을 바꿔 모델의 동작을 비교합니다. 실험을 다시 실행할 수 있도록 설정과 평가 기준, 실패 사례를 함께 남깁니다.', 'Ablation Studies · Evaluation · Error Analysis']
}
export const slug = (name:string) => name.toLowerCase().replaceAll(' ','-')
export const tagUrl = (tag:string) => '/tags/'+encodeURIComponent(tag)+'/'
export const formatDate = (d:Date) => d.toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
