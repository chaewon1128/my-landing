const content = {
  brand: {
    name: 'FIXIT',
  },
  navigation: {
    label: '페이지 메뉴',
    homeLabel: 'FIXIT 홈으로 이동',
    cta: '대기자 등록 안내',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
    links: [
      { href: '#problem', label: '이런 순간에' },
      { href: '#how-it-works', label: '이용 방법' },
      { href: '#faq', label: '자주 묻는 질문' },
      { href: '#what-you-get', label: '진단 정보' },
    ],
  },
  hero: {
    eyebrow: '고장 진단의 새로운 기준',
    title: '갑작스러운 고장,\n어디서부터 확인할지 막막할 때',
    description: '증상이나 사진을 입력하면 예상 원인과 해결 방법을 안내해요.',
    button: '대기자 등록하기',
    note: '복잡한 고장도, 하나씩 차근차근',
    preview: {
      title: 'AI 진단 리포트',
      status: '분석 완료',
      resultLabel: '예상 원인',
      result: '배수 필터 막힘',
      footnote: '직접 확인할 수 있어요',
      floatingNote: '해결 방법을 찾았어요',
    },
  },
  problem: {
    eyebrow: 'WHEN THINGS BREAK',
    title: '고장 앞에서 혼자 판단하기 어려우셨나요?',
    description:
      '고장 원인과 해결 방법을 찾기 어렵고, 수리가 필요한지 또는 비용이 얼마나 들지 판단하기 막막할 수 있어요.',
    cards: [
      {
        symbol: '?',
        title: '원인을 모르겠어요',
        description: '갑자기 생긴 문제, 어디부터 확인해야 할지 막막해요.',
      },
      {
        symbol: '⌁',
        title: '직접 고칠 수 있을까요?',
        description: '혼자 해결할 수 있는 문제인지 알고 싶어요.',
      },
      {
        symbol: '₩',
        title: '수리비가 걱정돼요',
        description: '수리가 필요하다면 비용 정보를 미리 확인하고 싶어요.',
      },
    ],
  },
  steps: {
    eyebrow: 'HOW IT WORKS',
    title: '증상을 알려주면, 해결 방향을 안내해요',
    description: '고장 증상을 바탕으로 예상 원인과 해결 방법을 확인해 보세요.',
    items: [
      {
        symbol: '＋',
        title: '증상 입력하기',
        description: '문제 상황을 텍스트나 사진으로 입력해요.',
      },
      {
        symbol: '✳',
        title: 'AI 진단 받기',
        description: '증상을 바탕으로 예상 원인을 확인해요.',
      },
      {
        symbol: '✓',
        title: '해결 방법 확인하기',
        description: '직접 해결할 수 있는지, 전문가 수리가 필요한지 살펴봐요.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    items: [
      {
        question: 'FIXIT은 어떤 서비스인가요?',
        answer:
          '고장 증상이나 사진을 바탕으로 예상 원인과 해결 방법을 안내하는 서비스예요. 직접 해결할 수 있는 문제인지, 전문가의 도움이 필요한지도 확인할 수 있어요.',
      },
      {
        question: '진단 결과는 얼마나 정확한가요?',
        answer:
          '진단 결과는 입력해 주신 정보를 바탕으로 한 예상 안내예요. 실제 원인과 다를 수 있으니, 위험이 있거나 문제가 계속되면 제품 사용을 멈추고 전문가에게 점검을 요청해 주세요.',
      },
      {
        question: '수리 비용이나 주변 업체 정보도 확인할 수 있나요?',
        answer:
          '전문가 수리가 필요하다고 판단되는 경우 예상 수리 비용과 주변 수리 업체 정보를 함께 안내해 드릴 예정이에요.',
      },
    ],
  },
  insights: {
    eyebrow: 'YOUR DIAGNOSIS',
    title: '고장 원인부터 필요한 수리 정보까지',
    description: '문제 상황에 따라 다음 정보를 안내해요.',
    items: [
      '예상 고장 원인',
      '직접 해결할 수 있는 방법',
      '전문가 수리가 필요한지 여부',
      '필요한 경우 예상 수리 비용과 주변 수리 업체 정보',
    ],
    preview: {
      title: '진단 결과',
      label: '확인된 문제',
      result: '배수 필터를 확인해 주세요',
      summary: '직접 해결할 수 있는 문제예요',
      costLabel: '예상 수리 비용',
      cost: '수리 전 미리 확인',
    },
  },
  waitlist: {
    eyebrow: 'COMING SOON',
    title: 'FIXIT 소식을 가장 먼저 받아보세요',
    description: '이메일을 등록하고 FIXIT 대기자 명단에 참여해 주세요.',
    emailLabel: '이메일 주소',
    placeholder: 'name@example.com',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료됐어요!',
    storageError:
      '브라우저 저장 공간에 접근할 수 없어 등록을 완료하지 못했어요. 저장 설정을 확인해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: {
    copyright: '고장 걱정 없는 일상을 위해.',
    backToTop: '맨 위로',
  },
}

export default content
