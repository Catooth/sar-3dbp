(function () {
  'use strict';

  window.__BPP_REPLAY_V2__ = true;

  window.addEventListener('DOMContentLoaded', function () {
    const I18N = {
      en: {
        threeMissing: 'Three.js is not loaded',
        missingElements: 'Missing page elements: {elements}',
        loadingTrajectories: 'Loading trajectories',
        replayControls: 'Replay controls',
        play: 'Play',
        pause: 'Pause',
        resume: 'Resume',
        stepDecision: 'Step',
        reset: 'Reset',
        trajectoryConfigAria: 'Trajectory and experiment configuration',
        trajectoryLibrary: 'Trajectory library',
        trajectoryFile: 'Trajectory file',
        refresh: 'Refresh',
        uploadTrajectory: 'Import trajectory',
        environmentConfig: 'Environment',
        bufferConfigK: 'Buffer window K',
        visibleQueueM: 'Visible queue M',
        bufferCapacity: 'Buffer capacity:',
        bufferRule: '. M must be greater than K.',
        dataType: 'Data type',
        experiment: 'Experiment',
        resolutionR: 'Resolution R',
        orientationCountO: 'Orientations O',
        playbackSettings: 'Playback',
        language: 'Language',
        animationSpeed: 'Animation speed',
        conveyorAnimation: 'Show conveyor stepping',
        packageLabels: 'Show package ID labels',
        trajectory: 'Trajectory',
        exportTrajectory: 'Export current trajectory',
        sceneAria: 'Online 3D bin-packing replay',
        waitingTrajectory: 'Waiting for trajectory',
        conveyorIdle: 'Conveyor idle',
        conveyorMoving: 'Conveyor stepping',
        experimentStatus: 'Experiment status',
        packingStatus: 'Packing status',
        utilization: 'Space utilization',
        packed: 'Packed',
        bufferUse: 'Buffer use',
        decisionStep: 'Decision step',
        bufferSlots: 'Buffer slots',
        visibleQueue: 'Visible conveyor queue',
        eventStream: 'Event stream',
        integerMinimum: '{field} must be an integer greater than or equal to {minimum}',
        vectorLength: '{field} must contain three values',
        traceRootObject: 'The trajectory root must be an object',
        unsupportedSchema: 'Unsupported schema: {schema}; expected {expected}',
        invalidRotations: 'allowed_rotations is invalid',
        kMismatch: 'experiment.K does not match candidate_k',
        mGreaterK: 'Visible queue M must be greater than buffer window K',
        rMismatch: 'R must equal container.size_vox[0]',
        oMismatch: 'O must equal the number of allowed_rotations',
        packagesEmpty: 'packages must not be empty',
        fieldObject: '{field} must be an object',
        duplicatePackageId: 'Duplicate package ID: {id}',
        duplicateArrival: 'Duplicate package arrival_index: {index}',
        invalidInitialWindow: 'initial_window is invalid',
        stepsArray: 'steps must be an array',
        discontinuousStep: '{field}.step is not contiguous',
        fieldArray: '{field} must be an array',
        placementMissing: '{field}.placement is missing',
        moveOrder: '{field}.moves order is not contiguous',
        unknownStepPackage: '{field} references an unknown package',
        moveEndpointsMissing: '{field} is missing source/destination',
        unnamedExperiment: 'Unnamed experiment',
        phasePositioning: '{action}: positioning #{id}',
        phaseMoving: '{action}: moving #{id}',
        actionStore: 'Buffering',
        actionPack: 'Packing',
        conveyorHeadExpected: 'Conveyor head should be #{expected}, but is #{actual}',
        packageOutOfBounds: 'Package #{id} is outside the container',
        packageOverlap: 'Package #{id} overlaps an existing package',
        unknownPackage: 'Unknown package #{id}',
        modelHeadMismatch: 'Model queue head is not #{id}',
        visibleHeadMismatch: 'Visible conveyor queue head is not #{id}',
        bufferSlotMismatch: 'Buffer slot {slot} does not contain #{id}',
        unsupportedSource: 'Unsupported source: {source}',
        onlyConveyorToBuffer: 'Only conveyor packages can enter the buffer',
        bufferSlotUnavailable: 'Buffer slot {slot} is unavailable',
        unsupportedDestination: 'Unsupported destination: {destination}',
        beforeQueueMismatch: 'step {step} visible_queue_before does not match the current queue',
        beforeBufferMismatch: 'step {step} buffer_before does not match the current buffer',
        beforeWindowMismatch: 'step {step} window_before does not match',
        afterQueueMismatch: 'step {step} visible_queue_after does not match the replay result',
        afterBufferMismatch: 'step {step} buffer_after does not match the replay result',
        afterWindowMismatch: 'step {step} window_after does not match the replay result',
        waitingStep: 'Waiting for step {step}',
        playbackFailed: 'Playback failed: {message}',
        replayComplete: 'Trajectory playback complete',
        traceLoaded: 'Trajectory loaded',
        loadingFile: 'Loading {name}',
        loadFailed: 'Load failed: {message}',
        libraryUnavailable: 'Unable to read trajectory library',
        importFailed: 'Import failed: {message}',
        paused: 'Paused',
        resumed: 'Playback resumed',
        empty: 'Empty',
        queueHead: 'Queue head',
        noBufferSlots: 'K=1, no buffer slots',
        slot: 'Slot {slot}',
        emptyQueue: 'Conveyor queue is empty',
        waitingWindow: 'waiting to enter window',
        noEvents: 'No events yet',
        sourceHistory: 'History',
        sourceUpload: 'Imported',
        readingTrajectories: 'Loading the trajectory library...',
        noTrajectories: 'No trajectory files',
        libraryEmpty: 'The trajectory library is empty. Import a JSON trajectory.',
        trajectoriesAvailable: '{count} trajectories available',
        staticLibraryUnavailable: 'The published trajectory library could not be loaded',
        sourcePath: '{path}',
        browserUpload: 'Stored in this browser: {name}',
        uploadNotSaved: 'Upload was not saved',
        eventReplenish: 'Replenish',
        eventBuffer: 'Buffer',
        eventPack: 'Pack',
        eventDecision: 'Decision',
        eventComplete: 'Complete',
        eventLoad: 'Load',
        messageReplenish: '#{id} entered the visible conveyor at the tail',
        messageBuffer: '#{id} -> buffer slot {slot}',
        messagePack: '#{id} -> ({x}, {y}, {z})',
        messageDecision: 'step {step} selected #{id}',
        messageComplete: 'Played {count} decision steps',
        messageLoad: '{label} · {dataType} · K{K} M{M} R{R} O{O}'
      },
      zh: {
        threeMissing: 'Three.js 未加载', missingElements: '页面缺少元素：{elements}', loadingTrajectories: '正在读取轨迹',
        replayControls: '回放控制', play: '播放', pause: '暂停', resume: '继续', stepDecision: '单步决策', reset: '复位',
        trajectoryConfigAria: '轨迹与实验配置', trajectoryLibrary: '轨迹库', trajectoryFile: '轨迹文件', refresh: '刷新', uploadTrajectory: '导入轨迹',
        environmentConfig: '环境配置', bufferConfigK: '缓冲配置 K', visibleQueueM: '可见队列 M', bufferCapacity: '缓冲实际容量：', bufferRule: '，且 M 必须大于 K。',
        dataType: '数据类型', experiment: '实验', resolutionR: '分辨率 R', orientationCountO: '旋转数 O', playbackSettings: '播放设置', language: '语言',
        animationSpeed: '动画速度', conveyorAnimation: '显示传送带步进动画', packageLabels: '显示包裹顶部数字标签', trajectory: '轨迹', exportTrajectory: '导出当前轨迹',
        sceneAria: '在线三维装箱轨迹回放', waitingTrajectory: '等待轨迹', conveyorIdle: '传送带待机', conveyorMoving: '传送带步进',
        experimentStatus: '实验状态', packingStatus: '装箱状态', utilization: '空间利用率', packed: '已装箱', bufferUse: '缓冲占用', decisionStep: '决策步',
        bufferSlots: '缓冲槽', visibleQueue: '可见传送队列', eventStream: '事件流', integerMinimum: '{field} 必须是大于等于 {minimum} 的整数', vectorLength: '{field} 必须包含三个值',
        traceRootObject: '轨迹根节点必须是对象', unsupportedSchema: '不支持 schema：{schema}，需要 {expected}', invalidRotations: 'allowed_rotations 非法', kMismatch: 'experiment.K 与 candidate_k 不一致',
        mGreaterK: '可见队列 M 必须大于缓冲配置 K', rMismatch: 'R 必须等于 container.size_vox[0]', oMismatch: 'O 必须等于 allowed_rotations 的数量', packagesEmpty: 'packages 不能为空',
        fieldObject: '{field} 必须是对象', duplicatePackageId: '包裹 ID 重复：{id}', duplicateArrival: '包裹 arrival_index 重复：{index}', invalidInitialWindow: 'initial_window 非法',
        stepsArray: 'steps 必须是数组', discontinuousStep: '{field}.step 不连续', fieldArray: '{field} 必须是数组', placementMissing: '{field}.placement 缺失', moveOrder: '{field}.moves 顺序不连续',
        unknownStepPackage: '{field} 引用了未知包裹', moveEndpointsMissing: '{field} 缺少 source/destination', unnamedExperiment: '未命名实验', phasePositioning: '{action}：定位 #{id}', phaseMoving: '{action}：搬运 #{id}',
        actionStore: '暂存', actionPack: '装箱', conveyorHeadExpected: '传送带队首应为 #{expected}，实际为 #{actual}', packageOutOfBounds: '包裹 #{id} 超出容器边界', packageOverlap: '包裹 #{id} 与已有包裹重叠',
        unknownPackage: '未知包裹 #{id}', modelHeadMismatch: '模型队列头部不是 #{id}', visibleHeadMismatch: '可见传送队列头部不是 #{id}', bufferSlotMismatch: '缓冲槽 {slot} 不是 #{id}',
        unsupportedSource: '不支持的来源：{source}', onlyConveyorToBuffer: '只有传送带包裹可以进入缓冲区', bufferSlotUnavailable: '缓冲槽 {slot} 不可用', unsupportedDestination: '不支持的目标：{destination}',
        beforeQueueMismatch: 'step {step} 的 visible_queue_before 与当前队列不一致', beforeBufferMismatch: 'step {step} 的 buffer_before 与当前缓冲区不一致', beforeWindowMismatch: 'step {step} 的 window_before 不一致',
        afterQueueMismatch: 'step {step} 的 visible_queue_after 与播放结果不一致', afterBufferMismatch: 'step {step} 的 buffer_after 与播放结果不一致', afterWindowMismatch: 'step {step} 的 window_after 与播放结果不一致',
        waitingStep: '等待 step {step}', playbackFailed: '播放失败：{message}', replayComplete: '轨迹播放完成', traceLoaded: '轨迹已加载', loadingFile: '正在加载 {name}', loadFailed: '加载失败：{message}',
        libraryUnavailable: '无法读取轨迹目录', importFailed: '导入失败：{message}', paused: '已暂停', resumed: '继续播放', empty: '空', queueHead: '队首',
        noBufferSlots: 'K=1，无缓冲槽', slot: '槽 {slot}', emptyQueue: '传送队列为空', waitingWindow: '待进入窗口', noEvents: '暂无事件',
        sourceHistory: '历史', sourceUpload: '已导入', readingTrajectories: '正在读取轨迹库…', noTrajectories: '没有轨迹文件', libraryEmpty: '轨迹库为空，可导入 JSON',
        trajectoriesAvailable: '{count} 条轨迹可用', staticLibraryUnavailable: '无法读取已发布的轨迹库',
        sourcePath: '{path}', browserUpload: '已保存在此浏览器：{name}', uploadNotSaved: '轨迹未保存',
        eventReplenish: '补充', eventBuffer: '暂存', eventPack: '装箱', eventDecision: '决策', eventComplete: '完成', eventLoad: '加载',
        messageReplenish: '#{id} 从队尾进入可见传送带', messageBuffer: '#{id} → 缓冲槽 {slot}', messagePack: '#{id} → ({x}, {y}, {z})', messageDecision: 'step {step} 选择 #{id}',
        messageComplete: '共播放 {count} 个决策步骤', messageLoad: '{label} · {dataType} · K{K} M{M} R{R} O{O}'
      }
    };
    let currentLanguage = 'en';

    function t(key, values) {
      let text = (I18N[currentLanguage] && I18N[currentLanguage][key]) || I18N.en[key] || key;
      Object.entries(values || {}).forEach(([name, value]) => {
        text = text.split('{' + name + '}').join(String(value));
      });
      return text;
    }

    const THREE = window.THREE;
    if (!THREE) throw new Error(t('threeMissing'));

    const ids = [
      'status-dot', 'status-text', 'run-btn', 'pause-btn', 'step-btn', 'reset-btn',
      'trajectory-select', 'refresh-btn', 'trajectory-upload', 'trajectory-source',
      'k-input', 'm-input', 'capacity-label', 'data-type-value', 'experiment-value',
      'resolution-value', 'orientation-value', 'episode-value', 'seed-value',
      'language-select', 'speed-select', 'belt-toggle', 'labels-toggle', 'export-btn', 'phase-badge', 'belt-badge',
      'config-badge', 'util-value', 'packed-value',
      'buffer-value', 'step-value', 'buffer-list', 'queue-list', 'event-log', 'scene-host'
    ];
    const el = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
    const missing = ids.filter(id => !el[id]);
    if (missing.length) throw new Error(t('missingElements', { elements: missing.join(', ') }));

    const SCHEMA = 'online-3dbpp-replay.v1';
    const ROTATIONS = [
      [0, 1, 2], [0, 2, 1], [1, 0, 2],
      [1, 2, 0], [2, 0, 1], [2, 1, 0]
    ];
    const BELT_START = -8.4;
    const BELT_END = -1.05;
    const BELT_LENGTH = BELT_END - BELT_START;
    const HOME = new THREE.Vector3(-2.20, -1.45, 2.65);
    const FALLBACK_COLORS = ['#d45745', '#e5a72f', '#3a83a6', '#4e9a70', '#7657a5', '#d26e9b', '#5f7d7a', '#c67837'];

    let C = { x: 8, y: 8, z: 6 };
    let VOX = 0.30;

    const state = {
      trace: null,
      traceLabel: '',
      source: '',
      config: null,
      packages: [],
      byId: new Map(),
      buffer: [],
      bufferOrder: [],
      modelQueue: [],
      conveyor: [],
      feedOrder: [],
      feedCursor: 0,
      placements: [],
      occupancy: new Uint32Array(C.x * C.y * C.z),
      utilization: 0,
      step: 0,
      selectedId: null,
      speed: 1,
      language: 'en',
      beltOn: true,
      labelsOn: true,
      beltMoving: false,
      busy: false,
      paused: false,
      autoRunning: false,
      completed: false,
      carrying: null,
      runToken: 0,
      eventLog: [],
      phase: t('waitingTrajectory'),
      phaseKey: 'waitingTrajectory',
      phaseParams: {},
      phaseError: false,
      sourceStatus: { key: 'readingFolders', params: {} },
      library: [],
      ready: false
    };

    function fail(message) {
      throw new Error(message);
    }

    function integer(value, field, minimum) {
      const result = Number(value);
      if (!Number.isInteger(result) || result < minimum) fail(t('integerMinimum', { field, minimum }));
      return result;
    }

    function vector3(value, field, positive) {
      if (!Array.isArray(value) || value.length !== 3) fail(t('vectorLength', { field }));
      return value.map((item, index) => integer(item, field + '[' + index + ']', positive ? 1 : 0));
    }

    function sameIds(left, right) {
      return Array.isArray(left) && Array.isArray(right) && left.length === right.length && left.every((value, index) => Number(value) === Number(right[index]));
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function bufferSnapshot() {
      return state.bufferOrder.map(packageId => ({ package_id: packageId, slot: state.buffer.findIndex(id => id === packageId) }));
    }

    function sameBuffer(left, right) {
      if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
      return left.every((item, index) => Number(item.package_id) === Number(right[index].package_id) && Number(item.slot) === Number(right[index].slot));
    }

    function normalizeTrace(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail(t('traceRootObject'));
      if (raw.schema !== SCHEMA) fail(t('unsupportedSchema', { schema: String(raw.schema), expected: SCHEMA }));

      const size = vector3(raw.container && raw.container.size_vox, 'container.size_vox', true);
      const rotations = Array.isArray(raw.allowed_rotations) ? raw.allowed_rotations.map((value, index) => integer(value, 'allowed_rotations[' + index + ']', 0)) : [];
      if (!rotations.length || rotations.some(value => value >= ROTATIONS.length)) fail(t('invalidRotations'));

      const experiment = raw.experiment && typeof raw.experiment === 'object' ? raw.experiment : {};
      const K = integer(experiment.K == null ? (raw.K == null ? raw.candidate_k : raw.K) : experiment.K, 'K', 1);
      if (raw.candidate_k != null && Number(raw.candidate_k) !== K) fail(t('kMismatch'));
      const fallbackM = Math.max(K + 1, Math.min(Array.isArray(raw.packages) ? raw.packages.length : K + 1, K + 3));
      const M = integer(experiment.M == null ? (experiment.visible_queue_length == null ? (raw.M == null ? fallbackM : raw.M) : experiment.visible_queue_length) : experiment.M, 'M', 2);
      if (M <= K) fail(t('mGreaterK'));
      const R = integer(experiment.R == null ? (raw.R == null ? size[0] : raw.R) : experiment.R, 'R', 1);
      if (R !== size[0]) fail(t('rMismatch'));
      const O = integer(experiment.O == null ? (raw.O == null ? rotations.length : raw.O) : experiment.O, 'O', 1);
      if (O !== rotations.length) fail(t('oMismatch'));

      if (!Array.isArray(raw.packages) || !raw.packages.length) fail(t('packagesEmpty'));
      const packageIds = new Set();
      const arrivalIndices = new Set();
      const packages = raw.packages.map((item, index) => {
        if (!item || typeof item !== 'object') fail(t('fieldObject', { field: 'packages[' + index + ']' }));
        const id = integer(item.id, 'packages[' + index + '].id', 0);
        if (packageIds.has(id)) fail(t('duplicatePackageId', { id }));
        packageIds.add(id);
        const dims = vector3(item.base_size_vox || item.size_vox, 'packages[' + index + '].base_size_vox', true);
        const arrivalIndex = integer(item.arrival_index == null ? index : item.arrival_index, 'packages[' + index + '].arrival_index', 0);
        if (arrivalIndices.has(arrivalIndex)) fail(t('duplicateArrival', { index: arrivalIndex }));
        arrivalIndices.add(arrivalIndex);
        const color = typeof item.color === 'string' && /^#[0-9a-f]{6}$/i.test(item.color) ? item.color : FALLBACK_COLORS[index % FALLBACK_COLORS.length];
        return {
          id,
          arrivalIndex,
          dims,
          currentDims: dims.slice(),
          color,
          density: Number(item.density == null ? 1 : item.density),
          mass: Number(item.mass == null ? 0 : item.mass),
          visual: null,
          box: null,
          label: null,
          labelTexture: null,
          location: 'feed'
        };
      }).sort((left, right) => left.arrivalIndex - right.arrivalIndex || left.id - right.id);

      const initialWindow = Array.isArray(raw.initial_window) ? raw.initial_window.map(Number) : [];
      if (initialWindow.length > K || initialWindow.some(id => !packageIds.has(id))) fail(t('invalidInitialWindow'));
      if (!Array.isArray(raw.steps)) fail(t('stepsArray'));
      raw.steps.forEach((step, index) => {
        if (!step || typeof step !== 'object' || Number(step.step) !== index) fail(t('discontinuousStep', { field: 'steps[' + index + ']' }));
        ['window_before', 'buffer_before', 'visible_queue_before', 'moves', 'arrivals_after', 'window_after', 'buffer_after', 'visible_queue_after'].forEach(field => {
          if (!Array.isArray(step[field])) fail(t('fieldArray', { field: 'steps[' + index + '].' + field }));
        });
        if (!step.placement || typeof step.placement !== 'object') fail(t('placementMissing', { field: 'steps[' + index + ']' }));
        vector3(step.placement.pos_vox, 'steps[' + index + '].placement.pos_vox', false);
        vector3(step.placement.size_vox, 'steps[' + index + '].placement.size_vox', true);
        step.moves.forEach((move, moveIndex) => {
          if (Number(move.order) !== moveIndex) fail(t('moveOrder', { field: 'steps[' + index + ']' }));
          if (!packageIds.has(Number(move.package_id))) fail(t('unknownStepPackage', { field: 'steps[' + index + ']' }));
          if (!move.source || !move.destination) fail(t('moveEndpointsMissing', { field: 'steps[' + index + '].moves[' + moveIndex + ']' }));
        });
      });

      return {
        trace: raw,
        packages,
        config: {
          name: String(experiment.name || t('unnamedExperiment')),
          dataType: String(experiment.data_type || raw.data_type || 'legacy'),
          dataTypeName: String(experiment.data_type_name || raw.data_type_name || experiment.data_type || raw.data_type || 'legacy'),
          K,
          M,
          R,
          O,
          rotations,
          candidateStrategy: String(experiment.candidate_strategy || ''),
          size
        }
      };
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x687580);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.up.set(0, 0, 1);
    camera.position.set(8.8, -12.5, 8.6);
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', t('sceneAria'));
    el['scene-host'].appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.target.set(-1.4, 0, 1.15);
    controls.enableDamping = true;
    controls.minDistance = 7;
    controls.maxDistance = 25;
    controls.maxPolarAngle = Math.PI * 0.48;

    scene.add(new THREE.HemisphereLight(0xdce4e8, 0x566065, 0.9));
    const keyLight = new THREE.DirectionalLight(0xf4f7f8, 1.2);
    keyLight.position.set(-4, -7, 12);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -12;
    keyLight.shadow.camera.right = 12;
    keyLight.shadow.camera.top = 12;
    keyLight.shadow.camera.bottom = -12;
    scene.add(keyLight);

    function checkerTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 896;
      canvas.height = 704;
      const ctx = canvas.getContext('2d');
      for (let row = 0; row < 11; row += 1) {
        for (let col = 0; col < 14; col += 1) {
          ctx.fillStyle = (row + col) % 2 ? '#747875' : '#90928d';
          ctx.fillRect(col * 64, row * 64, 64, 64);
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.encoding = THREE.sRGBEncoding;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return texture;
    }

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 22), new THREE.MeshBasicMaterial({ map: checkerTexture() }));
    floor.position.set(-1.2, 0, 0);
    scene.add(floor);
    const floorShadow = new THREE.Mesh(new THREE.PlaneGeometry(28, 22), new THREE.ShadowMaterial({ color: 0x34383a, opacity: 0.18 }));
    floorShadow.position.set(-1.2, 0, 0.006);
    floorShadow.receiveShadow = true;
    scene.add(floorShadow);

    const staticGroup = new THREE.Group();
    const packageGroup = new THREE.Group();
    const markerGroup = new THREE.Group();
    const containerGroup = new THREE.Group();
    scene.add(staticGroup, packageGroup, markerGroup, containerGroup);

    function addBox(parent, size, color, position, options) {
      const opt = options || {};
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(size[0], size[1], size[2]),
        new THREE.MeshStandardMaterial({
          color,
          roughness: opt.roughness == null ? 0.72 : opt.roughness,
          metalness: opt.metalness || 0,
          transparent: !!opt.transparent,
          opacity: opt.opacity == null ? 1 : opt.opacity,
          depthWrite: opt.depthWrite == null ? true : opt.depthWrite
        })
      );
      mesh.position.set(position[0], position[1], position[2]);
      mesh.castShadow = opt.castShadow !== false;
      mesh.receiveShadow = opt.receiveShadow !== false;
      parent.add(mesh);
      return mesh;
    }

    addBox(staticGroup, [BELT_LENGTH + 0.4, 1.72, 0.34], 0x2b3235, [(BELT_START + BELT_END) / 2, 0, 0.28]);
    addBox(staticGroup, [BELT_LENGTH + 0.54, 0.12, 0.28], 0x6f7a7e, [(BELT_START + BELT_END) / 2, -0.92, 0.48], { metalness: 0.35 });
    addBox(staticGroup, [BELT_LENGTH + 0.54, 0.12, 0.28], 0x6f7a7e, [(BELT_START + BELT_END) / 2, 0.92, 0.48], { metalness: 0.35 });
    addBox(staticGroup, [0.12, 2, 0.65], 0xc49a2f, [BELT_END + 0.06, 0, 0.58], { metalness: 0.15 });
    addBox(staticGroup, [4.8, 2.8, 0.30], 0x3d464a, [2.25, -2.55, 0.22]);
    addBox(staticGroup, [4.45, 2.45, 0.045], 0x657277, [2.25, -2.55, 0.395], { metalness: 0.15 });

    const beltMarkers = [];
    for (let index = 0; index < 18; index += 1) {
      beltMarkers.push(addBox(staticGroup, [0.055, 1.55, 0.018], index % 2 ? 0xaeb8bb : 0xd2b34e, [BELT_START + index * BELT_LENGTH / 18, 0, 0.465], { castShadow: false }));
    }

    const containerOrigin = new THREE.Vector3(1.35, 0.55, 0.36);

    function disposeObject(object) {
      object.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach(material => material.dispose());
        }
      });
    }

    function clearGroup(group) {
      while (group.children.length) {
        const object = group.children[0];
        group.remove(object);
        disposeObject(object);
      }
    }

    function rebuildContainer() {
      clearGroup(containerGroup);
      const size = new THREE.Vector3(C.x * VOX, C.y * VOX, C.z * VOX);
      addBox(containerGroup, [size.x, size.y, 0.07], 0x3a78a0,
        [containerOrigin.x + size.x / 2, containerOrigin.y + size.y / 2, containerOrigin.z - 0.035],
        { transparent: true, opacity: 0.42, castShadow: false });
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(size.x, size.y, size.z)),
        new THREE.LineBasicMaterial({ color: 0x397aa7, transparent: true, opacity: 0.78 })
      );
      edges.position.copy(containerOrigin).add(size.clone().multiplyScalar(0.5));
      containerGroup.add(edges);
      const divisions = Math.min(30, Math.max(C.x, C.y));
      const grid = new THREE.GridHelper(size.x, divisions, 0x6998b7, 0x9ab5c6);
      grid.scale.z = size.y / size.x;
      grid.rotation.x = Math.PI / 2;
      grid.position.set(containerOrigin.x + size.x / 2, containerOrigin.y + size.y / 2, containerOrigin.z + 0.005);
      containerGroup.add(grid);
    }

    const bufferSlotVisuals = [];
    function bufferSlotPosition(slot) {
      const col = slot % 3;
      const row = Math.floor(slot / 3);
      return new THREE.Vector3(0.90 + col * 1.35, -3.00 + row * 1.05, 0.42);
    }

    function rebuildBufferSlots() {
      bufferSlotVisuals.forEach(object => {
        markerGroup.remove(object);
        disposeObject(object);
      });
      bufferSlotVisuals.length = 0;
      const capacity = state.config ? state.config.K - 1 : 0;
      for (let slot = 0; slot < capacity; slot += 1) {
        const pos = bufferSlotPosition(slot);
        const line = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 0.95, 0.035)),
          new THREE.LineBasicMaterial({ color: 0x9db2aa })
        );
        line.position.set(pos.x, pos.y, 0.425);
        markerGroup.add(line);
        bufferSlotVisuals.push(line);
      }
    }

    function cylinderBetween(mesh, a, b) {
      const delta = new THREE.Vector3().subVectors(b, a);
      const length = Math.max(0.001, delta.length());
      mesh.position.copy(a).add(b).multiplyScalar(0.5);
      mesh.scale.set(1, length, 1);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
    }

    function createArm() {
      const group = new THREE.Group();
      const armBlue = new THREE.MeshStandardMaterial({ color: 0x2f78b7, roughness: 0.52, metalness: 0.16 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x30393d, roughness: 0.4, metalness: 0.35 });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.58, 0.54, 28), dark);
      base.rotation.x = Math.PI / 2;
      base.position.set(0, -0.35, 0.28);
      base.castShadow = base.receiveShadow = true;
      group.add(base);
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.33, 0.72, 24), armBlue);
      column.rotation.x = Math.PI / 2;
      column.position.set(0, -0.35, 0.78);
      column.castShadow = true;
      group.add(column);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 1, 24), armBlue);
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1, 24), armBlue);
      upper.castShadow = fore.castShadow = true;
      group.add(upper, fore);
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.31, 24, 16), dark);
      shoulder.position.set(0, -0.35, 1.10);
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 16), dark);
      const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), dark);
      group.add(shoulder, elbow, wrist);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.13, 24), dark);
      pad.rotation.x = Math.PI / 2;
      group.add(pad);
      staticGroup.add(group);
      return { group, upper, fore, shoulder, elbow, wrist, pad };
    }

    const arm = createArm();
    const armTarget = HOME.clone();

    function solveElbowPosition(target) {
      const shoulder = new THREE.Vector3(0, -0.35, 1.10);
      const toTarget = new THREE.Vector3().subVectors(target, shoulder);
      const horizontal = Math.hypot(toTarget.x, toTarget.y);
      const radial = horizontal > 0.001 ? new THREE.Vector3(toTarget.x / horizontal, toTarget.y / horizontal, 0) : new THREE.Vector3(1, 0, 0);
      const L1 = 2.75;
      const L2 = 2.55;
      const reach = Math.min(L1 + L2 - 0.02, Math.max(0.35, toTarget.length()));
      const q2 = Math.acos(Math.max(-1, Math.min(1, (reach * reach - L1 * L1 - L2 * L2) / (2 * L1 * L2))));
      const rawQ1 = Math.atan2(toTarget.z, horizontal) + Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
      const minimumQ1 = Math.asin((1.35 - shoulder.z) / L1);
      const q1 = Math.max(minimumQ1, Math.min(Math.PI - minimumQ1, rawQ1));
      const elbow = shoulder.clone().add(radial.multiplyScalar(Math.cos(q1) * L1));
      elbow.z += Math.sin(q1) * L1;
      return elbow;
    }

    function updateArmGeometry() {
      const shoulder = new THREE.Vector3(0, -0.35, 1.10);
      const elbow = solveElbowPosition(armTarget);
      cylinderBetween(arm.upper, shoulder, elbow);
      cylinderBetween(arm.fore, elbow, armTarget);
      arm.elbow.position.copy(elbow);
      arm.wrist.position.copy(armTarget);
      arm.pad.position.copy(armTarget).add(new THREE.Vector3(0, 0, -0.12));
      arm.pad.rotation.set(Math.PI / 2, 0, 0);
      if (state.carrying && state.carrying.visual) {
        const height = state.carrying.currentDims[2] * VOX;
        state.carrying.visual.position.set(armTarget.x, armTarget.y, armTarget.z - 0.18 - height / 2);
      }
    }

    function labelTexture(text) {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(255,255,255,.96)';
      ctx.fillRect(12, 8, 104, 48);
      ctx.strokeStyle = '#273238';
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 8, 104, 48);
      ctx.fillStyle = '#172024';
      ctx.font = '500 30px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 64, 33);
      const texture = new THREE.CanvasTexture(canvas);
      texture.encoding = THREE.sRGBEncoding;
      return texture;
    }

    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const unitEdges = new THREE.EdgesGeometry(unitBox);

    function setPackageDims(pkg, dims) {
      pkg.currentDims = dims.slice();
      if (!pkg.box) return;
      pkg.box.scale.set(dims[0] * VOX, dims[1] * VOX, dims[2] * VOX);
      pkg.label.position.set(0, 0, dims[2] * VOX / 2 + 0.22);
    }

    function createPackageVisual(pkg) {
      if (pkg.visual) return pkg.visual;
      const group = new THREE.Group();
      const box = new THREE.Mesh(unitBox, new THREE.MeshStandardMaterial({ color: pkg.color, roughness: 0.63 }));
      box.castShadow = true;
      box.receiveShadow = true;
      box.add(new THREE.LineSegments(unitEdges, new THREE.LineBasicMaterial({ color: 0x243034, transparent: true, opacity: 0.68 })));
      const texture = labelTexture('#' + pkg.id);
      const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
      label.scale.set(0.58, 0.29, 1);
      group.add(box, label);
      packageGroup.add(group);
      pkg.visual = group;
      pkg.box = box;
      pkg.label = label;
      pkg.labelTexture = texture;
      label.visible = state.labelsOn;
      setPackageDims(pkg, pkg.currentDims);
      return group;
    }

    function clearPackages() {
      state.packages.forEach(pkg => {
        if (pkg.visual) packageGroup.remove(pkg.visual);
        if (pkg.box && pkg.box.material) pkg.box.material.dispose();
        if (pkg.label && pkg.label.material) pkg.label.material.dispose();
        if (pkg.labelTexture) pkg.labelTexture.dispose();
      });
    }

    function queuePositions() {
      const positions = new Map();
      const count = Math.max(1, state.config ? state.config.M : state.conveyor.length);
      const pitch = Math.min(1.15, (BELT_LENGTH - 0.9) / Math.max(1, count - 1));
      state.conveyor.forEach((id, index) => {
        const pkg = state.byId.get(id);
        positions.set(id, new THREE.Vector3(BELT_END - 0.55 - index * pitch, 0, 0.47 + pkg.currentDims[2] * VOX / 2));
      });
      return positions;
    }

    function bufferPackagePosition(pkg, slot) {
      const base = bufferSlotPosition(slot);
      return new THREE.Vector3(base.x, base.y, base.z + pkg.currentDims[2] * VOX / 2);
    }

    function placementFromDestination(destination) {
      const pos = vector3(destination.pos_vox, 'destination.pos_vox', false);
      const dims = vector3(destination.size_vox, 'destination.size_vox', true);
      return { x: pos[0], y: pos[1], z: pos[2], dims, rotationIndex: integer(destination.rotation_index, 'destination.rotation_index', 0) };
    }

    function containerPackagePosition(placement) {
      return new THREE.Vector3(
        containerOrigin.x + (placement.x + placement.dims[0] / 2) * VOX,
        containerOrigin.y + (placement.y + placement.dims[1] / 2) * VOX,
        containerOrigin.z + (placement.z + placement.dims[2] / 2) * VOX
      );
    }

    function nextFrame() {
      return new Promise(resolve => requestAnimationFrame(resolve));
    }

    function eased(value) {
      return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
    }

    async function tween(duration, update, token) {
      let elapsed = 0;
      let previous = performance.now();
      while (elapsed < duration) {
        await nextFrame();
        if (token !== state.runToken) throw new Error('cancelled');
        const now = performance.now();
        if (!state.paused) {
          elapsed += Math.min(50, now - previous);
          update(eased(Math.min(1, elapsed / duration)));
        }
        previous = now;
      }
      update(1);
    }

    async function tweenArm(destination, token, factor) {
      const start = armTarget.clone();
      const distance = start.distanceTo(destination);
      const duration = Math.max(220, (250 + distance * 290) * (factor || 1) / state.speed);
      await tween(duration, value => armTarget.lerpVectors(start, destination, value), token);
    }

    async function moveWithArm(pkg, destination, dims, actionKey, token) {
      setPhase('phasePositioning', { actionKey, id: pkg.id });
      const height = pkg.currentDims[2] * VOX;
      const pick = pkg.visual.position.clone().add(new THREE.Vector3(0, 0, height / 2 + 0.18));
      const prePick = pick.clone();
      prePick.z = Math.max(3.15, pick.z + 1.05);
      await tweenArm(prePick, token);
      await tweenArm(pick, token, 0.72);
      state.carrying = pkg;
      setPackageDims(pkg, dims);
      setPhase('phaseMoving', { actionKey, id: pkg.id });
      await tweenArm(prePick, token, 0.72);
      const placeTool = destination.clone().add(new THREE.Vector3(0, 0, dims[2] * VOX / 2 + 0.18));
      const prePlace = placeTool.clone();
      prePlace.z = Math.max(3.15, placeTool.z + 1.05);
      await tweenArm(prePlace, token);
      await tweenArm(placeTool, token, 0.72);
      state.carrying = null;
      pkg.visual.position.copy(destination);
      await tweenArm(prePlace, token, 0.72);
      await tweenArm(HOME, token, 0.78);
    }

    async function animateConveyorLayout(token) {
      const targets = queuePositions();
      const starts = new Map();
      state.conveyor.forEach(id => starts.set(id, state.byId.get(id).visual.position.clone()));
      state.beltMoving = true;
      renderAll();
      try {
        await tween(620 / state.speed, value => {
          state.conveyor.forEach(id => state.byId.get(id).visual.position.lerpVectors(starts.get(id), targets.get(id), value));
        }, token);
      } finally {
        state.beltMoving = false;
        renderAll();
      }
    }

    async function advanceConveyor(packageId, token) {
      if (state.conveyor[0] !== packageId) fail(t('conveyorHeadExpected', { expected: packageId, actual: state.conveyor[0] }));
      state.conveyor.shift();
      if (state.feedCursor < state.feedOrder.length) {
        const nextId = state.feedOrder[state.feedCursor++];
        const pkg = state.byId.get(nextId);
        createPackageVisual(pkg);
        pkg.location = 'conveyor';
        state.conveyor.push(nextId);
        pkg.visual.position.set(BELT_START + 0.12, 0, 0.47 + pkg.currentDims[2] * VOX / 2);
        logEvent('eventReplenish', 'messageReplenish', { id: nextId });
      }
      await animateConveyorLayout(token);
    }

    function occIndex(x, y, z) {
      return x + C.x * (y + C.y * z);
    }

    function occupy(pkg, placement) {
      for (let z = placement.z; z < placement.z + placement.dims[2]; z += 1) {
        for (let y = placement.y; y < placement.y + placement.dims[1]; y += 1) {
          for (let x = placement.x; x < placement.x + placement.dims[0]; x += 1) {
            if (x < 0 || y < 0 || z < 0 || x >= C.x || y >= C.y || z >= C.z) fail(t('packageOutOfBounds', { id: pkg.id }));
            if (state.occupancy[occIndex(x, y, z)]) fail(t('packageOverlap', { id: pkg.id }));
            state.occupancy[occIndex(x, y, z)] = pkg.id + 1;
          }
        }
      }
    }

    async function executeMove(move, token) {
      const packageId = Number(move.package_id);
      const pkg = state.byId.get(packageId);
      if (!pkg) fail(t('unknownPackage', { id: packageId }));
      const sourceKind = move.source.kind;
      const destinationKind = move.destination.kind;

      if (sourceKind === 'conveyor') {
        if (state.modelQueue[0] !== packageId) fail(t('modelHeadMismatch', { id: packageId }));
        if (state.conveyor[0] !== packageId) fail(t('visibleHeadMismatch', { id: packageId }));
      } else if (sourceKind === 'buffer') {
        const slot = integer(move.source.slot, 'source.slot', 0);
        if (state.buffer[slot] !== packageId) fail(t('bufferSlotMismatch', { slot, id: packageId }));
      } else {
        fail(t('unsupportedSource', { source: sourceKind }));
      }

      if (destinationKind === 'buffer') {
        if (sourceKind !== 'conveyor') fail(t('onlyConveyorToBuffer'));
        const slot = integer(move.destination.slot, 'destination.slot', 0);
        if (slot >= state.buffer.length || state.buffer[slot] != null) fail(t('bufferSlotUnavailable', { slot }));
        await moveWithArm(pkg, bufferPackagePosition(pkg, slot), pkg.dims, 'actionStore', token);
        state.modelQueue.shift();
        await advanceConveyor(packageId, token);
        state.buffer[slot] = packageId;
        state.bufferOrder.push(packageId);
        pkg.location = 'buffer';
        logEvent('eventBuffer', 'messageBuffer', { id: packageId, slot: slot + 1 });
        renderAll();
        return;
      }

      if (destinationKind !== 'container') fail(t('unsupportedDestination', { destination: destinationKind }));
      const placement = placementFromDestination(move.destination);
      await moveWithArm(pkg, containerPackagePosition(placement), placement.dims, 'actionPack', token);
      if (sourceKind === 'conveyor') {
        state.modelQueue.shift();
        await advanceConveyor(packageId, token);
      } else {
        const slot = Number(move.source.slot);
        state.buffer[slot] = null;
        state.bufferOrder = state.bufferOrder.filter(id => id !== packageId);
      }
      occupy(pkg, placement);
      pkg.location = 'container';
      pkg.placement = placement;
      state.placements.push({
        package_id: packageId,
        pos_vox: [placement.x, placement.y, placement.z],
        size_vox: placement.dims.slice(),
        rotation_index: placement.rotationIndex
      });
      logEvent('eventPack', 'messagePack', { id: packageId, x: placement.x, y: placement.y, z: placement.z });
      renderAll();
    }

    function validateBeforeStep(step) {
      if (!sameIds(step.visible_queue_before.map(Number), state.modelQueue)) fail(t('beforeQueueMismatch', { step: state.step }));
      if (!sameBuffer(step.buffer_before, bufferSnapshot())) fail(t('beforeBufferMismatch', { step: state.step }));
      if (!sameIds(step.window_before.map(Number), state.bufferOrder.concat(state.modelQueue))) fail(t('beforeWindowMismatch', { step: state.step }));
    }

    function validateAfterStep(step) {
      if (!sameIds(step.visible_queue_after.map(Number), state.modelQueue)) fail(t('afterQueueMismatch', { step: step.step }));
      if (!sameBuffer(step.buffer_after, bufferSnapshot())) fail(t('afterBufferMismatch', { step: step.step }));
      if (!sameIds(step.window_after.map(Number), state.bufferOrder.concat(state.modelQueue))) fail(t('afterWindowMismatch', { step: step.step }));
    }

    async function executeTraceStep() {
      if (!state.trace || state.busy || state.completed) return false;
      const step = state.trace.steps[state.step];
      if (!step) {
        finishReplay();
        return false;
      }
      const token = state.runToken;
      state.busy = true;
      state.selectedId = Number(step.selected_package_id);
      renderAll();
      try {
        validateBeforeStep(step);
        logEvent('eventDecision', 'messageDecision', { step: step.step, id: state.selectedId });
        const moves = step.moves.slice().sort((left, right) => Number(left.order) - Number(right.order));
        for (const move of moves) await executeMove(move, token);
        step.arrivals_after.map(Number).forEach(packageId => {
          if (!state.modelQueue.includes(packageId)) state.modelQueue.push(packageId);
        });
        state.utilization = Number(step.after_space_util || 0);
        validateAfterStep(step);
        state.step += 1;
        state.selectedId = null;
        renderAll();
        if (state.step >= state.trace.steps.length) finishReplay();
        else setPhase('waitingStep', { step: state.step });
        return true;
      } catch (error) {
        if (error.message !== 'cancelled') setPhase('playbackFailed', { message: error.message }, true);
        return false;
      } finally {
        state.busy = false;
        renderAll();
      }
    }

    function finishReplay() {
      state.completed = true;
      state.beltMoving = false;
      const terminalUtil = Number(state.trace && state.trace.terminal && state.trace.terminal.final_space_util);
      if (Number.isFinite(terminalUtil)) state.utilization = terminalUtil;
      setPhase('replayComplete');
      logEvent('eventComplete', 'messageComplete', { count: state.step });
      renderAll();
    }

    async function autoLoop() {
      if (!state.trace || state.autoRunning || state.completed) return;
      state.autoRunning = true;
      state.paused = false;
      renderAll();
      const token = state.runToken;
      try {
        while (token === state.runToken && !state.completed) {
          if (state.paused) {
            await nextFrame();
            continue;
          }
          const ok = await executeTraceStep();
          if (!ok || token !== state.runToken) break;
          await tween(260 / state.speed, function () {}, token);
        }
      } catch (error) {
        if (error.message !== 'cancelled') setPhase('playbackFailed', { message: error.message }, true);
      } finally {
        state.autoRunning = false;
        state.paused = false;
        renderAll();
      }
    }

    function translatedText(key, params) {
      const values = Object.assign({}, params || {});
      if (values.actionKey) values.action = t(values.actionKey);
      return t(key, values);
    }

    function logEvent(kindKey, messageKey, params) {
      state.eventLog.push({ sequence: state.eventLog.length + 1, kindKey, messageKey, params: Object.assign({}, params || {}), step: state.step });
      renderEventLog();
    }

    function renderPhase() {
      state.phase = translatedText(state.phaseKey, state.phaseParams);
      el['phase-badge'].textContent = state.phase;
      el['status-text'].textContent = state.phase;
      el['status-dot'].className = 'status-dot' + (state.phaseError ? ' error' : state.busy ? ' busy' : '');
    }

    function setPhase(key, params, isError) {
      state.phaseKey = key;
      state.phaseParams = Object.assign({}, params || {});
      state.phaseError = Boolean(isError);
      renderPhase();
    }

    function resetStateForTrace(normalized, label, source) {
      state.runToken += 1;
      state.autoRunning = false;
      state.busy = false;
      state.paused = false;
      state.completed = false;
      state.carrying = null;
      state.selectedId = null;
      state.trace = normalized.trace;
      state.traceLabel = label;
      state.source = source;
      state.config = normalized.config;
      state.packages = normalized.packages;
      state.byId = new Map(state.packages.map(pkg => [pkg.id, pkg]));
      state.buffer = new Array(Math.max(0, state.config.K - 1)).fill(null);
      state.bufferOrder = [];
      state.modelQueue = state.trace.initial_window.map(Number);
      state.feedOrder = state.packages.map(pkg => pkg.id);
      state.conveyor = state.feedOrder.slice(0, state.config.M);
      state.feedCursor = state.conveyor.length;
      state.placements = [];
      state.utilization = 0;
      state.step = 0;
      state.eventLog = [];

      C = { x: state.config.size[0], y: state.config.size[1], z: state.config.size[2] };
      VOX = 2.4 / Math.max(C.x, C.y, C.z);
      state.occupancy = new Uint32Array(C.x * C.y * C.z);
      rebuildContainer();
      rebuildBufferSlots();

      state.conveyor.forEach(id => {
        const pkg = state.byId.get(id);
        createPackageVisual(pkg);
        pkg.location = 'conveyor';
      });
      const positions = queuePositions();
      state.conveyor.forEach(id => state.byId.get(id).visual.position.copy(positions.get(id)));
      armTarget.copy(HOME);
      logEvent('eventLoad', 'messageLoad', {
        label,
        dataType: state.config.dataTypeName,
        K: state.config.K,
        M: state.config.M,
        R: state.config.R,
        O: state.config.O
      });
      setPhase('traceLoaded');
      renderAll();
    }

    function loadTrace(raw, label, source) {
      const normalized = normalizeTrace(raw);
      clearPackages();
      resetStateForTrace(normalized, label, source);
      state.ready = true;
      return normalized;
    }

    function pkgInline(id) {
      if (id == null) return '<span class="empty">' + escapeHtml(t('empty')) + '</span>';
      const pkg = state.byId.get(id);
      return '<span class="pkg-inline" style="--pkg-color:' + pkg.color + '"><span class="tiny-swatch" aria-hidden="true"></span><span>#' + id + ' · ' + pkg.dims.join('×') + '</span></span>';
    }

    function renderBuffer() {
      if (!state.buffer.length) {
        el['buffer-list'].innerHTML = '<div class="empty">' + escapeHtml(t('noBufferSlots')) + '</div>';
        return;
      }
      el['buffer-list'].innerHTML = state.buffer.map((id, slot) =>
        '<div class="slot-row"><span class="slot-key">' + escapeHtml(t('slot', { slot: slot + 1 })) + '</span>' + pkgInline(id) + '</div>'
      ).join('');
    }

    function renderQueue() {
      if (!state.conveyor.length) {
        el['queue-list'].innerHTML = '<div class="empty">' + escapeHtml(t('emptyQueue')) + '</div>';
        return;
      }
      const candidateSet = new Set(state.modelQueue);
      el['queue-list'].innerHTML = state.conveyor.map((id, index) => {
        const tag = index === 0 ? t('queueHead') : '+' + index;
        const suffix = candidateSet.has(id) ? '' : ' · ' + t('waitingWindow');
        return '<div class="queue-row"><span class="slot-key">' + tag + '</span>' + pkgInline(id).replace('</span></span>', suffix + '</span></span>') + '</div>';
      }).join('');
    }

    function renderEventLog() {
      const rows = state.eventLog.slice(-80).reverse();
      el['event-log'].innerHTML = rows.length ? rows.map(item =>
        '<div class="event-row"><span class="event-seq">' + String(item.sequence).padStart(2, '0') + '</span><span class="event-copy"><strong>' + escapeHtml(translatedText(item.kindKey, item.params)) + '</strong> · ' + escapeHtml(translatedText(item.messageKey, item.params)) + '</span></div>'
      ).join('') : '<div class="empty">' + escapeHtml(t('noEvents')) + '</div>';
    }

    function renderAll() {
      const config = state.config;
      const totalSteps = state.trace ? state.trace.steps.length : 0;
      const finalCount = state.trace && Array.isArray(state.trace.final_placements) ? state.trace.final_placements.length : 0;
      el['k-input'].value = config ? config.K : '';
      el['m-input'].value = config ? config.M : '';
      el['capacity-label'].textContent = config ? String(config.K - 1) : '—';
      el['data-type-value'].textContent = config ? config.dataTypeName : '—';
      el['experiment-value'].textContent = config ? config.name : '—';
      el['resolution-value'].textContent = config ? String(config.R) : '—';
      el['orientation-value'].textContent = config ? String(config.O) : '—';
      el['episode-value'].textContent = state.trace ? String(state.trace.episode) : '—';
      el['seed-value'].textContent = state.trace ? String(state.trace.seed) : '—';
      el['config-badge'].textContent = config ? 'K ' + config.K + ' · M ' + config.M + ' · R ' + config.R + ' · O ' + config.O : 'K — · M — · R — · O —';
      el['util-value'].textContent = state.utilization.toFixed(2) + '%';
      el['packed-value'].textContent = state.placements.length + ' / ' + finalCount;
      el['buffer-value'].textContent = state.buffer.filter(id => id != null).length + ' / ' + (config ? config.K - 1 : 0);
      el['step-value'].textContent = state.step + ' / ' + totalSteps;
      el['run-btn'].disabled = !state.trace || state.busy || state.autoRunning || state.completed;
      el['pause-btn'].disabled = !state.autoRunning && !state.busy;
      el['pause-btn'].textContent = state.paused ? t('resume') : t('pause');
      el['step-btn'].disabled = !state.trace || state.busy || state.autoRunning || state.completed;
      el['reset-btn'].disabled = !state.trace || ((state.busy || state.autoRunning) && !state.paused);
      el['export-btn'].disabled = !state.trace;
      el['refresh-btn'].disabled = state.busy || state.autoRunning;
      el['trajectory-select'].disabled = state.busy || state.autoRunning || !state.library.length;
      el['trajectory-upload'].disabled = state.busy || state.autoRunning;
      el['belt-badge'].textContent = state.beltMoving ? t('conveyorMoving') : t('conveyorIdle');
      renderBuffer();
      renderQueue();
      renderEventLog();
      syncLabelVisibility();
    }

    function syncLabelVisibility() {
      state.packages.forEach(pkg => {
        if (pkg.label) pkg.label.visible = state.labelsOn;
      });
    }

    async function fetchJson(url) {
      const response = await fetch(url);
      if (!response.ok) fail('HTTP ' + response.status);
      return response.json();
    }

    async function browserTrajectoriesAccess(mode, operation) {
      // GitHub Pages project sites for the same account share an origin.
      const sitePath = new URL('./', document.baseURI).pathname;
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open('3dbpp-trajectories:' + sitePath, 1);
        request.onupgradeneeded = () => {
          request.result.createObjectStore('trajectories', { keyPath: 'id', autoIncrement: true });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      try {
        return await new Promise((resolve, reject) => {
          const transaction = db.transaction('trajectories', mode);
          const request = operation(transaction.objectStore('trajectories'));
          transaction.oncomplete = () => resolve(request.result);
          transaction.onabort = () => reject(transaction.error || request.error);
        });
      } finally {
        db.close();
      }
    }

    async function listBrowserTrajectories() {
      try {
        const records = await browserTrajectoriesAccess('readonly', store => store.getAll());
        return records.map(({ id, trace, ...item }) => ({
          ...item, id: 'uploaded/' + id, storageKey: id, source: 'uploaded'
        })).sort((left, right) => left.name.localeCompare(right.name));
      } catch (error) {
        // Built-in trajectories remain available when browser storage is disabled.
        console.warn('Unable to read imported trajectories', error);
        return [];
      }
    }

    function optionLabel(item) {
      const source = item.source === 'histories' ? t('sourceHistory') : t('sourceUpload');
      const config = ['K' + (item.K == null ? '?' : item.K), 'M' + (item.M == null ? '?' : item.M), 'R' + (item.R == null ? '?' : item.R), 'O' + (item.O == null ? '?' : item.O)].join(' ');
      return '[' + source + '] ' + item.name + ' · ' + item.data_type + ' · ' + config;
    }

    function setSourceStatus(key, params) {
      state.sourceStatus = { key, params: Object.assign({}, params || {}) };
      renderSourceStatus();
    }

    function renderSourceStatus() {
      el['trajectory-source'].textContent = translatedText(state.sourceStatus.key, state.sourceStatus.params);
    }

    function renderLibraryOptions(preferredId) {
      const selectedId = preferredId || el['trajectory-select'].value;
      el['trajectory-select'].replaceChildren();
      if (!state.library.length) {
        const option = document.createElement('option');
        option.textContent = t('noTrajectories');
        option.value = '';
        el['trajectory-select'].appendChild(option);
        return null;
      }
      state.library.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = optionLabel(item);
        el['trajectory-select'].appendChild(option);
      });
      const selected = state.library.find(item => item.id === selectedId) || state.library[0];
      el['trajectory-select'].value = selected.id;
      return selected;
    }

    function applyLanguage(language) {
      currentLanguage = language === 'zh' ? 'zh' : 'en';
      state.language = currentLanguage;
      el['language-select'].value = currentLanguage;
      document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
      document.querySelectorAll('[data-i18n]').forEach(node => {
        node.textContent = t(node.dataset.i18n);
      });
      document.querySelectorAll('[data-i18n-aria-label]').forEach(node => {
        node.setAttribute('aria-label', t(node.dataset.i18nAriaLabel));
      });
      renderer.domElement.setAttribute('aria-label', t('sceneAria'));
      renderLibraryOptions(el['trajectory-select'].value);
      renderSourceStatus();
      renderPhase();
      renderAll();
    }

    async function loadLibraryItem(item) {
      setPhase('loadingFile', { name: item.name });
      try {
        if (item.storageKey != null) {
          const record = await browserTrajectoriesAccess('readonly', store => store.get(item.storageKey));
          if (!record) fail(t('libraryUnavailable'));
          loadTrace(record.trace, item.name, item.source);
          setSourceStatus('browserUpload', { name: item.name });
        } else {
          const trace = await fetchJson(item.url);
          loadTrace(trace, item.name, item.source);
          setSourceStatus('sourcePath', { path: item.source + '/' + item.name });
        }
      } catch (error) {
        setPhase('loadFailed', { message: error.message }, true);
      }
    }

    async function refreshLibrary(preferredId, autoLoad) {
      setSourceStatus('readingTrajectories');
      try {
        const payload = await fetchJson('./trajectories.json');
        state.library = payload.trajectories.concat(await listBrowserTrajectories());
        if (!state.library.length) {
          renderLibraryOptions('');
          setSourceStatus('libraryEmpty');
          renderAll();
          return;
        }
        const selected = renderLibraryOptions(preferredId);
        setSourceStatus('trajectoriesAvailable', { count: state.library.length });
        renderAll();
        if (autoLoad) await loadLibraryItem(selected);
      } catch (error) {
        state.library = [];
        renderLibraryOptions('');
        setSourceStatus('staticLibraryUnavailable');
        setPhase('libraryUnavailable', {}, true);
        renderAll();
      }
    }

    async function importFile(file) {
      if (!file) return;
      try {
        const raw = JSON.parse(await file.text());
        const { config } = normalizeTrace(raw);
        const { K, M, R, O, dataType } = config;
        const key = await browserTrajectoriesAccess('readwrite', store => store.add({
          name: file.name, data_type: dataType, K, M, R, O, trace: raw
        }));
        await refreshLibrary('uploaded/' + key, true);
      } catch (error) {
        setPhase('importFailed', { message: error.message }, true);
        setSourceStatus('uploadNotSaved');
      } finally {
        el['trajectory-upload'].value = '';
      }
    }

    function exportTrace() {
      if (!state.trace || !state.config) return;
      const trace = JSON.parse(JSON.stringify(state.trace));
      trace.data_type = state.config.dataType;
      trace.data_type_name = state.config.dataTypeName;
      trace.K = state.config.K;
      trace.M = state.config.M;
      trace.R = state.config.R;
      trace.O = state.config.O;
      trace.experiment = Object.assign({}, trace.experiment || {}, {
        data_type: state.config.dataType,
        data_type_name: state.config.dataTypeName,
        K: state.config.K,
        M: state.config.M,
        R: state.config.R,
        O: state.config.O,
        buffer_capacity: state.config.K - 1,
        visible_queue_length: state.config.M
      });
      const blob = new Blob([JSON.stringify(trace, null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = (state.traceLabel || 'trajectory').replace(/\.json$/i, '') + '-web.json';
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function resetReplay() {
      if (!state.trace || ((state.busy || state.autoRunning) && !state.paused)) return;
      loadTrace(JSON.parse(JSON.stringify(state.trace)), state.traceLabel, state.source);
    }

    el['run-btn'].addEventListener('click', autoLoop);
    el['pause-btn'].addEventListener('click', function () {
      state.paused = !state.paused;
      setPhase(state.paused ? 'paused' : 'resumed');
      renderAll();
    });
    el['step-btn'].addEventListener('click', executeTraceStep);
    el['reset-btn'].addEventListener('click', resetReplay);
    el['refresh-btn'].addEventListener('click', function () {
      refreshLibrary(el['trajectory-select'].value, true);
    });
    el['trajectory-select'].addEventListener('change', function () {
      const item = state.library.find(entry => entry.id === this.value);
      if (item) loadLibraryItem(item);
    });
    el['trajectory-upload'].addEventListener('change', function () {
      importFile(this.files && this.files[0]);
    });
    el['export-btn'].addEventListener('click', exportTrace);
    el['language-select'].addEventListener('change', function () {
      applyLanguage(this.value);
    });
    el['speed-select'].addEventListener('change', function () {
      state.speed = Number(this.value) || 1;
    });
    el['belt-toggle'].addEventListener('change', function () {
      state.beltOn = this.checked;
    });
    el['labels-toggle'].addEventListener('change', function () {
      state.labelsOn = this.checked;
      syncLabelVisibility();
      renderAll();
    });

    function resize() {
      const rect = el['scene-host'].getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(el['scene-host']);

    let previousFrame = performance.now();
    function animate(now) {
      requestAnimationFrame(animate);
      const delta = Math.min(0.05, (now - previousFrame) / 1000);
      previousFrame = now;
      if (state.beltMoving && state.beltOn && !state.paused) {
        beltMarkers.forEach(marker => {
          marker.position.x += delta * 1.65 * state.speed;
          if (marker.position.x > BELT_END) marker.position.x -= BELT_LENGTH;
        });
      }
      updateArmGeometry();
      controls.update();
      renderer.render(scene, camera);
    }

    window.__bppLab = {
      state,
      renderer,
      scene,
      loadTrace,
      stepOnce: executeTraceStep,
      autoLoop,
      reset: resetReplay,
      refreshLibrary,
      summary: function () {
        return {
          phase: state.phase,
          source: state.source,
          config: state.config ? Object.assign({}, state.config, { rotations: state.config.rotations.slice(), size: state.config.size.slice() }) : null,
          step: state.step,
          modelQueue: state.modelQueue.slice(),
          conveyor: state.conveyor.slice(),
          buffer: state.buffer.slice(),
          placements: state.placements.length,
          utilization: state.utilization,
          beltMoving: state.beltMoving,
          language: state.language,
          labelsOn: state.labelsOn,
          visibleLabels: state.packages.filter(pkg => pkg.label && pkg.label.visible).length,
          ready: state.ready
        };
      }
    };

    rebuildContainer();
    resize();
    applyLanguage('en');
    requestAnimationFrame(animate);
    refreshLibrary('', true);
  });
})();
