// Dữ liệu câu hỏi: n=số câu, p=phần, q=câu hỏi, o=4 đáp án A-D, a=vị trí đáp án đúng (0=A..3=D)
// guess:true = file gốc không đánh dấu đáp án, cần kiểm tra lại
const QUESTIONS = [
 {
  "n": 1,
  "p": "Phần I Vật chất và ý thức",
  "q": "Trong định nghĩa của V.I. Lênin, thuật ngữ vật chất được sử dụng với tư cách nào?",
  "o": [
   "Một phạm trù triết học có tính khái quát rộng nhất.",
   "Một khái niệm vật lý chỉ những vật thể có khối lượng.",
   "Một khái niệm hóa học chỉ những chất có cấu tạo nguyên tử.",
   "Một khái niệm sinh học chỉ những cơ thể có khả năng sống."
  ],
  "a": 0
 },
 {
  "n": 2,
  "p": "Phần I Vật chất và ý thức",
  "q": "Thuộc tính đặc trưng của vật chất theo quan niệm của triết học Mác - Lênin là:",
  "o": [
   "Là tồn tại khách quan, độc lập với ý thức con người.",
   "Là phạm trù triết học.",
   "Là tất cả những gì đem lại cho con người cảm giác.",
   "Là toàn bộ thế giới khách quan."
  ],
  "a": 0
 },
 {
  "n": 3,
  "p": "Phần I Vật chất và ý thức",
  "q": "Việc phân biệt phạm trù vật chất với các dạng vật chất cụ thể có ý nghĩa gì?",
  "o": [
   "Tránh đồng nhất vật chất với một dạng tồn tại cụ thể.",
   "Khẳng định vật chất chỉ tồn tại trong những vật thể rắn.",
   "Loại bỏ các dạng vật chất chưa được con người nhận biết.",
   "Xác định mọi vật thể đều tồn tại vĩnh viễn không đổi."
  ],
  "a": 0
 },
 {
  "n": 4,
  "p": "Phần I Vật chất và ý thức",
  "q": "Luận điểm vật chất tồn tại không lệ thuộc vào cảm giác khẳng định điều gì?",
  "o": [
   "Sự tồn tại của vật chất độc lập với việc con người cảm nhận.",
   "Sự tồn tại của vật chất phụ thuộc vào việc con người cảm nhận.",
   "Sự tồn tại của vật chất bắt đầu khi con người hình thành cảm giác.",
   "Sự tồn tại của vật chất chấm dứt khi con người mất khả năng cảm giác."
  ],
  "a": 0
 },
 {
  "n": 5,
  "p": "Phần I Vật chất và ý thức",
  "q": "Luận điểm vật chất được cảm giác chép lại, chụp lại, phản ánh khẳng định điều gì?",
  "o": [
   "Con người có khả năng nhận thức thế giới vật chất khách quan.",
   "Con người chỉ có khả năng nhận thức trạng thái tinh thần riêng mình.",
   "Con người không có khả năng nhận thức bản chất thế giới khách quan.",
   "Con người có khả năng tạo ra thế giới bằng hoạt động cảm giác."
  ],
  "a": 0
 },
 {
  "n": 6,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một dạng vật chất chưa được phát hiện bằng thiết bị hiện có vẫn là vật chất nếu có đặc điểm nào?",
  "o": [
   "Tồn tại khách quan, không phụ thuộc vào ý thức của con người.",
   "Tồn tại trong tưởng tượng, được nhiều người cùng tin là có thực.",
   "Được giả định trong tư duy, chưa cần bất kỳ cơ sở khách quan.",
   "Được đặt tên trong lý thuyết, không cần liên hệ với hiện thực."
  ],
  "a": 0
 },
 {
  "n": 7,
  "p": "Phần I Vật chất và ý thức",
  "q": "Định nghĩa vật chất của V.I. Lênin khắc phục hạn chế nào của chủ nghĩa duy vật trước Mác?",
  "o": [
   "Đồng nhất vật chất nói chung với một số dạng vật chất cụ thể.",
   "Thừa nhận thế giới vật chất tồn tại khách quan ngoài ý thức người.",
   "Khẳng định nhận thức của con người có nguồn gốc từ thế giới vật chất.",
   "Phân biệt hình ảnh tinh thần với đối tượng vật chất được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 8,
  "p": "Phần I Vật chất và ý thức",
  "q": "Theo chủ nghĩa duy vật biện chứng, tính thống nhất của thế giới được xác lập ở đâu?",
  "o": [
   "Ở tính vật chất của thế giới.",
   "Ở tính tinh thần của thế giới.",
   "Ở ý muốn riêng của con người.",
   "Ở ý niệm tuyệt đối vĩnh cửu."
  ],
  "a": 0
 },
 {
  "n": 9,
  "p": "Phần I Vật chất và ý thức",
  "q": "Vận động, xét theo nghĩa rộng nhất của triết học, được hiểu như thế nào?",
  "o": [
   "Mọi sự biến đổi nói chung của sự vật, hiện tượng.",
   "Mọi sự thay đổi vị trí của vật thể trong không gian.",
   "Mọi sự tăng trưởng về quy mô của các cơ thể sống.",
   "Mọi sự tiến bộ liên tục của các hình thức xã hội."
  ],
  "a": 0
 },
 {
  "n": 10,
  "p": "Phần I Vật chất và ý thức",
  "q": "Quan hệ giữa vật chất và vận động được hiểu như thế nào?",
  "o": [
   "Vận động là phương thức tồn tại của vật chất.",
   "Vận động là trạng thái bên ngoài của vật chất.",
   "Vật chất tồn tại trước khi có mọi vận động.",
   "Vật chất tồn tại tách khỏi tất cả vận động."
  ],
  "a": 0
 },
 {
  "n": 11,
  "p": "Phần I Vật chất và ý thức",
  "q": "Trường phái triết học nào cho vận động là tuyệt đối, đứng im là tương đối?",
  "o": [
   "Chủ nghĩa duy vật biện chứng",
   "Chủ nghĩa duy vật tự phát",
   "Chủ nghĩa duy tâm khách quan",
   "Chủ nghĩa duy vật siêu hình thế kỷ XVII – XVIII"
  ],
  "a": 0
 },
 {
  "n": 12,
  "p": "Phần I Vật chất và ý thức",
  "q": "Đứng im có tính tương đối được hiểu như thế nào?",
  "o": [
   "Sự ổn định chỉ diễn ra trong những quan hệ và điều kiện nhất định.",
   "Sự bất biến luôn diễn ra trong mọi quan hệ và mọi điều kiện tồn tại.",
   "Sự ổn định chỉ tồn tại trong ý thức, không có trong thế giới khách quan.",
   "Sự ổn định luôn loại bỏ mọi biến đổi bên trong của sự vật, hiện tượng."
  ],
  "a": 0
 },
 {
  "n": 13,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một tòa nhà ổn định về cấu trúc vẫn diễn ra các biến đổi vật lý bên trong. Điều này minh họa điều gì?",
  "o": [
   "Đứng im tương đối gắn liền với vận động tuyệt đối.",
   "Đứng im tuyệt đối loại bỏ mọi dạng vận động bên trong.",
   "Vận động chỉ xuất hiện khi cấu trúc tòa nhà bị phá vỡ.",
   "Vận động chỉ tồn tại trong cảm giác của người quan sát."
  ],
  "a": 0
 },
 {
  "n": 14,
  "p": "Phần I Vật chất và ý thức",
  "q": "Không gian và thời gian được chủ nghĩa duy vật biện chứng xác định như thế nào?",
  "o": [
   "Những hình thức tồn tại của vật chất.",
   "Những sản phẩm tùy ý của cảm giác.",
   "Những thực thể tách rời mọi vật chất.",
   "Những quy ước không có cơ sở khách quan."
  ],
  "a": 0
 },
 {
  "n": 15,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một vật thể bị phá hủy không có nghĩa vật chất nói chung bị tiêu diệt. Vì sao?",
  "o": [
   "Vật thể chỉ là một dạng tồn tại cụ thể của vật chất.",
   "Vật thể luôn tồn tại vĩnh viễn bất kể mọi tác động bên ngoài.",
   "Vật chất chỉ tồn tại trong những vật thể nguyên vẹn ban đầu.",
   "Vật chất chỉ là tên gọi do ý thức con người quy định."
  ],
  "a": 0
 },
 {
  "n": 16,
  "p": "Phần I Vật chất và ý thức",
  "q": "Nhận định nào phân biệt đúng vật chất và ý thức theo chủ nghĩa duy vật biện chứng?",
  "o": [
   "Vật chất tồn tại khách quan; ý thức phản ánh thế giới khách quan.",
   "Vật chất tồn tại chủ quan; ý thức tạo ra thế giới khách quan.",
   "Vật chất là hình ảnh tinh thần; ý thức là đối tượng được phản ánh.",
   "Vật chất phụ thuộc cảm giác; ý thức độc lập với mọi cơ sở vật chất."
  ],
  "a": 0
 },
 {
  "n": 17,
  "p": "Phần I Vật chất và ý thức",
  "q": "Ý thức là thuộc tính của dạng vật chất nào?",
  "o": [
   "Bộ óc người có tổ chức cao.",
   "Mọi vật thể có khối lượng lớn.",
   "Mọi cơ thể có khả năng sống.",
   "Mọi hệ thống có thể truyền tin."
  ],
  "a": 0
 },
 {
  "n": 18,
  "p": "Phần I Vật chất và ý thức",
  "q": "Nguồn gốc tự nhiên của ý thức gồm những yếu tố nào?",
  "o": [
   "Bộ óc người và thế giới khách quan tác động vào bộ óc.",
   "Bộ óc người và ý niệm tuyệt đối tồn tại ngoài tự nhiên.",
   "Ngôn ngữ người và hệ thống các quan hệ trong đời sống xã hội.",
   "Lao động người và quá trình tích lũy kinh nghiệm trong xã hội."
  ],
  "a": 0
 },
 {
  "n": 19,
  "p": "Phần I Vật chất và ý thức",
  "q": "Chọn câu trả lời đúng theo quan điểm của triết học Mác-Lênin:",
  "o": [
   "Ý thức được hình thành trực tiếp từ lao động.",
   "Ý thức có nguồn gốc từ một ý niệm",
   "Ý thức là hiện tượng bẩm sinh ở con người.",
   "Ý thức là quá trình tiến hóa cao của giới tự nhiên."
  ],
  "a": 3,
  "guess": true
 },
 {
  "n": 20,
  "p": "Phần I Vật chất và ý thức",
  "q": "Ph.Ăngghen viết: “...... là điều kiện cơ bản đầu tiên của toàn bộ đời sống loài người, và như thế đến một mức mà trên một ý nghĩa nào đó, chúng ta phải nói: ....... đã sáng tạo ra bản thân con người”. Hãy điền một từ vào chỗ trống để hoàn thiện câu trên.",
  "o": [
   "Lao động",
   "Vật chất",
   "Tự nhiên",
   "Sản xuất"
  ],
  "a": 0
 },
 {
  "n": 21,
  "p": "Phần I Vật chất và ý thức",
  "q": "Vai trò của bộ óc người đối với ý thức được hiểu như thế nào?",
  "o": [
   "Là cơ sở vật chất để hoạt động ý thức diễn ra.",
   "Là nguồn tự tạo mọi nội dung ý thức ngoài hiện thực.",
   "Là nơi tiếp nhận ý thức từ thế giới tinh thần độc lập.",
   "Là bộ phận không liên quan đến hoạt động nhận thức người."
  ],
  "a": 0
 },
 {
  "n": 22,
  "p": "Phần I Vật chất và ý thức",
  "q": "Trong quá trình hình thành ý thức, lao động có vai trò nào?",
  "o": [
   "Giúp con người cải tạo và nhận thức thế giới khách quan.",
   "Giúp con người tách hoàn toàn khỏi tác động thế giới khách quan.",
   "Giúp con người tạo ra vật chất bằng ý muốn chủ quan riêng mình.",
   "Giúp con người hình thành ý thức không cần điều kiện tự nhiên."
  ],
  "a": 0
 },
 {
  "n": 23,
  "p": "Phần I Vật chất và ý thức",
  "q": "Ngôn ngữ có vai trò nào đối với tư duy và đời sống xã hội?",
  "o": [
   "Là công cụ tư duy và phương tiện giao tiếp của con người.",
   "Là nguồn gốc tự nhiên duy nhất hình thành ý thức con người.",
   "Là hoạt động bản năng tách khỏi quá trình tư duy của con người.",
   "Là hệ thống ký hiệu không mang nội dung nhận thức của con người."
  ],
  "a": 0
 },
 {
  "n": 24,
  "p": "Phần I Vật chất và ý thức",
  "q": "Việc kinh nghiệm của thế hệ trước được truyền cho thế hệ sau thông qua ngôn ngữ thể hiện điều gì?",
  "o": [
   "Ý thức hình thành và phát triển trong đời sống xã hội.",
   "Ý thức phát triển độc lập với lao động và quan hệ xã hội.",
   "Ý thức chỉ là sự sao chép máy móc hoạt động sinh học.",
   "Ý thức được truyền nguyên vẹn chỉ bằng cơ chế di truyền."
  ],
  "a": 0
 },
 {
  "n": 25,
  "p": "Phần I Vật chất và ý thức",
  "q": "Phản ánh, với tư cách thuộc tính phổ biến của vật chất, được hiểu như thế nào?",
  "o": [
   "Lưu giữ, tái tạo đặc điểm của đối tượng qua sự tác động qua lại.",
   "Sao chép mọi đặc điểm của đối tượng mà không có sự tác động nào.",
   "Tạo ra mọi đặc điểm của đối tượng chỉ bằng ý muốn chủ quan riêng mình.",
   "Xóa bỏ toàn bộ đặc điểm của đối tượng trong mọi sự tác động qua lại."
  ],
  "a": 0
 },
 {
  "n": 26,
  "p": "Phần I Vật chất và ý thức",
  "q": "Hình thức phản ánh cao nhất, chỉ xuất hiện ở con người, là gì?",
  "o": [
   "Phản ánh ý thức.",
   "Phản ánh vật lý.",
   "Phản ánh hóa học.",
   "Phản ánh sinh học."
  ],
  "a": 0
 },
 {
  "n": 27,
  "p": "Phần I Vật chất và ý thức",
  "q": "Tìm đáp án sai theo quan điểm của chủ nghĩa duy vật biện chứng:",
  "o": [
   "Ý thức là thuộc tính của một dạng vật chất.",
   "Ý thức là hình thức phản ánh chỉ có ở con người.",
   "Thuộc tính phản ánh cũng phát triển từ thấp đến cao, từ đơn giản đến phức tạp.",
   "Phản ánh là thuộc tính của mọi dạng vật chất."
  ],
  "a": null,
  "guess": true
 },
 {
  "n": 28,
  "p": "Phần I Vật chất và ý thức",
  "q": "Bản chất của ý thức là:",
  "o": [
   "Là sự phản ánh hiện thực khách quan vào đầu óc con người một cách năng động và sáng tạo.",
   "Là sự hồi tưởng lại kiếp trước.",
   "Là sự mách bảo của thượng đế.",
   "Là sự phản ánh nguyên vẹn cái bên ngoài."
  ],
  "a": 0
 },
 {
  "n": 29,
  "p": "Phần I Vật chất và ý thức",
  "q": "Gọi ý thức là hình ảnh chủ quan của thế giới khách quan có nghĩa là gì?",
  "o": [
   "Nội dung khách quan được phản ánh qua hoạt động của chủ thể.",
   "Nội dung khách quan được tạo ra từ ý muốn của chủ thể.",
   "Nội dung ý thức không có liên hệ với thế giới bên ngoài.",
   "Nội dung ý thức luôn giống hệt đối tượng được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 30,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một kiến trúc sư hình dung công trình trên cơ sở nhu cầu, vật liệu và điều kiện thực tế trước khi xây dựng. Điều này thể hiện đặc điểm nào của ý thức?",
  "o": [
   "Khả năng phản ánh sáng tạo và dự kiến hoạt động.",
   "Khả năng sinh ra vật chất chỉ bằng ý nghĩ riêng mình.",
   "Khả năng tồn tại độc lập với mọi điều kiện khách quan.",
   "Khả năng sao chép thụ động hiện trạng không có cải biến."
  ],
  "a": 0
 },
 {
  "n": 31,
  "p": "Phần I Vật chất và ý thức",
  "q": "Tính sáng tạo của ý thức phải được hiểu trên cơ sở nào?",
  "o": [
   "Sự phản ánh hiện thực và hoạt động thực tiễn.",
   "Sự tách rời hiện thực và phủ nhận thực tiễn.",
   "Sự sinh ra vật chất bằng mong muốn riêng mình.",
   "Sự đồng nhất ý nghĩ với đối tượng vật chất."
  ],
  "a": 0
 },
 {
  "n": 32,
  "p": "Phần I Vật chất và ý thức",
  "q": "Yếu tố quan trọng nhất trong kết cấu của ý thức:",
  "o": [
   "Tri thức.",
   "Ý chí.",
   "Niềm tin.",
   "Tình cảm."
  ],
  "a": 0
 },
 {
  "n": 33,
  "p": "Phần I Vật chất và ý thức",
  "q": "Theo quan điểm của chủ nghĩa Mác-Lênin:",
  "o": [
   "Vật chất quyết định nội dung, bản chất và sự vận động, phát triển của ý thức.",
   "Vật chất chỉ quyết định nội dung của ý thức, không quyết định sự vận động, phát triển của ý thức.",
   "Vật chất quyết định sự vật động và bản chất của thức, không quyết định nội dung của ý thức.",
   "Vật chất chỉ quyết định bản chất của ý thức, không quyết định sự vận động của ý thức"
  ],
  "a": 0
 },
 {
  "n": 34,
  "p": "Phần I Vật chất và ý thức",
  "q": "Ý thức tác động trở lại vật chất bằng con đường nào?",
  "o": [
   "Thông qua hoạt động thực tiễn của chính con người.",
   "Thông qua ý muốn tách rời mọi hành động của con người.",
   "Thông qua sức mạnh tinh thần không cần điều kiện vật chất.",
   "Thông qua việc thay thế hoàn toàn các quy luật khách quan."
  ],
  "a": 0
 },
 {
  "n": 35,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một kế hoạch đúng đắn chỉ có thể tạo ra kết quả khi được tổ chức thực hiện. Điều này cho thấy điều gì?",
  "o": [
   "Ý thức tác động đến hiện thực thông qua hoạt động thực tiễn.",
   "Ý thức tự biến thành hiện thực không cần lực lượng vật chất.",
   "Ý thức không có vai trò đối với hoạt động của con người.",
   "Ý thức quyết định hiện thực mà không chịu điều kiện khách quan."
  ],
  "a": 0
 },
 {
  "n": 36,
  "p": "Phần I Vật chất và ý thức",
  "q": "Cơ sở lý luận của nguyên tắc tôn trọng khách quan, phát huy tính năng động chủ quan là gì?",
  "o": [
   "Quan hệ biện chứng giữa vật chất và ý thức.",
   "Quan hệ tách rời giữa vật chất và ý thức.",
   "Quan hệ đồng nhất giữa ý thức và vật chất.",
   "Quan hệ ý thức sinh ra toàn bộ vật chất."
  ],
  "a": 0
 },
 {
  "n": 37,
  "p": "Phần I Vật chất và ý thức",
  "q": "Nguyên tắc tôn trọng khách quan yêu cầu điều gì khi xây dựng kế hoạch?",
  "o": [
   "Xuất phát từ thực tế và tôn trọng các quy luật khách quan.",
   "Xuất phát từ mong muốn và thay thế các quy luật khách quan.",
   "Xuất phát từ cảm tính và bỏ qua mọi điều kiện thực tế.",
   "Xuất phát từ ý chí và coi nhẹ mọi nguồn lực hiện có."
  ],
  "a": 0
 },
 {
  "n": 38,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một đơn vị đặt mục tiêu vượt xa nguồn lực, cho rằng quyết tâm có thể thay thế mọi điều kiện vật chất. Sai lầm này là gì?",
  "o": [
   "Tuyệt đối hóa ý chí, coi nhẹ các điều kiện khách quan.",
   "Tôn trọng hiện thực, phát huy đúng năng lực của chủ thể.",
   "Khái quát thực tiễn, vận dụng đúng những quy luật khách quan.",
   "Phân tích nguồn lực, xác định đúng các khả năng phát triển."
  ],
  "a": 0
 },
 {
  "n": 39,
  "p": "Phần I Vật chất và ý thức",
  "q": "Phát huy tính năng động chủ quan phải gắn với yêu cầu nào?",
  "o": [
   "Chủ động hành động trên cơ sở điều kiện và quy luật khách quan.",
   "Chủ động hành động trên cơ sở phủ nhận điều kiện và quy luật khách quan.",
   "Chờ đợi hoàn cảnh tự thay đổi rồi mới xác định mục tiêu hành động.",
   "Duy trì cách làm có sẵn mà không xem xét biến đổi của hoàn cảnh."
  ],
  "a": 0
 },
 {
  "n": 40,
  "p": "Phần I Vật chất và ý thức",
  "q": "Một nhóm nghiên cứu điều chỉnh giả thuyết khi có chứng cứ mới đáng tin cậy. Cách làm này thể hiện điều gì?",
  "o": [
   "Tôn trọng thực tế khách quan trong hoạt động nhận thức.",
   "Lấy mong muốn chủ quan làm căn cứ thay thế chứng cứ.",
   "Phủ nhận vai trò của tư duy trong hoạt động nhận thức.",
   "Tuyệt đối hóa giả thuyết ban đầu trước mọi chứng cứ mới."
  ],
  "a": 0
 },
 {
  "n": 41,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Phương pháp tư duy nào đòi hỏi phải nhận thức đối tượng ở trạng thái luôn vận động biến đổi, nằm trong khuynh hướng phổ quát là phát triển và nguồn gốc của sự biến đổi là do mâu thuẫn nội tại?",
  "o": [
   "Phương pháp biện chứng.",
   "Phương pháp siêu hình.",
   "Phương pháp duy tâm chủ quan.",
   "Phương pháp chiết trung, ngụy biện."
  ],
  "a": 0
 },
 {
  "n": 42,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Đặc trưng cơ bản của phương pháp tư duy siêu hình là gì?",
  "o": [
   "Xem xét sự vật trong trạng thái cô lập và tĩnh tại.",
   "Xem xét sự vật trong mối liên hệ và sự vận động.",
   "Xem xét sự vật trong quá trình phát sinh và tiêu vong.",
   "Xem xét sự vật trong sự thống nhất của các mặt đối lập."
  ],
  "a": 0
 },
 {
  "n": 43,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Chọn phát biểu **KHÔNG ĐÚNG** về đặc trưng của phương pháp tư duy biện chứng?",
  "o": [
   "Coi nguyên nhân của sự biến đổi của đối tượng nằm ở các lực lượng siêu nhiên bên ngoài đối tượng.",
   "Nhận thức đối tượng trong các mối liên hệ phổ biến vốn có của nó.",
   "Nhận thức đối tượng ở trạng thái luôn vận động biến đổi, nằm trong khuynh hướng phổ quát là phát triển.",
   "Khẳng định nguồn gốc của sự biến đổi là do sự đấu tranh giữa các mặt đối lập của mâu thuẫn nội tại."
  ],
  "a": 0
 },
 {
  "n": 44,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Khi xem xét một sự vật, nếu chủ thể nhận thức \"chỉ nhìn thấy cây mà không thấy rừng\", chỉ nhìn thấy trạng thái tĩnh mà quên mất sự vận động của sự vật, thì chủ thể đó đang mắc phải sai lầm của phương pháp tư duy nào?",
  "o": [
   "Phương pháp siêu hình.",
   "Phương pháp biện chứng.",
   "Phương pháp duy tâm chủ quan.",
   "Phương pháp ngụy biện và chiết trung."
  ],
  "a": 0
 },
 {
  "n": 45,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Một nhà khoa học khi nghiên cứu một hiện tượng xã hội chỉ chú ý đến các yếu tố thống kê tĩnh tại ở một thời điểm, tách rời hiện tượng đó khỏi hoàn cảnh lịch sử và phủ nhận mâu thuẫn bên trong của nó. Cách nghiên cứu này mang đặc trưng của phương pháp tư duy nào?",
  "o": [
   "Phương pháp siêu hình.",
   "Phương pháp biện chứng duy vật.",
   "Phương pháp lịch sử - cụ thể.",
   "Phương pháp biện chứng tự phát."
  ],
  "a": 0
 },
 {
  "n": 46,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Khi thảo luận nhóm để phân tích nguyên nhân thất bại của một phong trào xã hội, nếu một sinh viên chỉ liệt kê các dữ kiện tĩnh tại ở một thời điểm, tách rời phong trào đó khỏi hoàn cảnh lịch sử, sinh viên này cần phải điều chỉnh phương pháp tư duy nào để phù hợp với yêu cầu phân tích khoa học?",
  "o": [
   "Từ bỏ phương pháp tư duy siêu hình để chuyển sang phương pháp tư duy biện chứng.",
   "Từ bỏ phương pháp ngụy biện để chuyển sang phương pháp duy tâm chủ quan.",
   "Từ bỏ phương pháp biện chứng tự phát để chuyển sang phương pháp chiết trung.",
   "Từ bỏ phương pháp nhận thức kinh nghiệm để trở về với phương pháp tư duy giáo điều."
  ],
  "a": 0
 },
 {
  "n": 47,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Biện chứng khách quan là gì?",
  "o": [
   "Biện chứng của thế giới tồn tại độc lập với ý thức con người.",
   "Biện chứng của tư duy tồn tại tách rời mọi hiện thực khách quan.",
   "Biện chứng của ý niệm tuyệt đối sinh ra toàn bộ thế giới vật chất.",
   "Biện chứng của cảm giác cá nhân tạo ra các sự vật bên ngoài."
  ],
  "a": 0
 },
 {
  "n": 48,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Biện chứng chủ quan được hiểu như thế nào?",
  "o": [
   "Biện chứng của tư duy phản ánh biện chứng của hiện thực khách quan.",
   "Biện chứng của tư duy sinh ra mọi quy luật của hiện thực khách quan.",
   "Biện chứng của tư duy không có liên hệ với sự vận động vật chất.",
   "Biện chứng của tư duy đồng nhất hoàn toàn với sự vật được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 49,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Quan hệ giữa biện chứng khách quan và biện chứng chủ quan là gì?",
  "o": [
   "Biện chứng khách quan quy định và được biện chứng chủ quan phản ánh.",
   "Biện chứng chủ quan sinh ra và quyết định mọi biện chứng khách quan.",
   "Biện chứng khách quan đồng nhất hoàn toàn với mọi biện chứng chủ quan.",
   "Biện chứng chủ quan tồn tại độc lập và không phản ánh biện chứng khách quan."
  ],
  "a": 0
 },
 {
  "n": 50,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Phép biện chứng duy vật là:",
  "o": [
   "Phép biện chứng được xác lập trên lập trường của chủ nghĩa duy vật.",
   "Phép biện chứng của ý niệm tuyệt đối.",
   "Phép biện chứng do Ăngghen sáng lập.",
   "Phép biện chứng do V.I. Lênin sáng lập."
  ],
  "a": 0
 },
 {
  "n": 51,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Đối tượng nghiên cứu của phép biện chứng duy vật là gì?",
  "o": [
   "Những quy luật phổ biến của tự nhiên, xã hội và tư duy.",
   "Những quy luật riêng biệt chỉ của một ngành khoa học tự nhiên.",
   "Những quy luật riêng biệt chỉ của một lĩnh vực đời sống xã hội.",
   "Những quy luật hình thức chỉ của hoạt động suy luận trong tư duy."
  ],
  "a": 0
 },
 {
  "n": 52,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Nguyên lý cơ bản của phép biện chứng duy vật là nguyên lý nào?",
  "o": [
   "Nguyên lý về mối liên hệ phổ biến và về sự phát triển",
   "Nguyên lý về sự tồn tại khách quan của vật chất",
   "Nguyên lý về sự vận động và đứng im của các sự vật",
   "Nguyên lý về tính liên tục và tính gián đoạn của thế giới vật chất"
  ],
  "a": 0
 },
 {
  "n": 53,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Mối liên hệ được hiểu như thế nào?",
  "o": [
   "Sự quy định, tác động, chuyển hóa giữa các sự vật hoặc các mặt trong sự vật.",
   "Sự đặt cạnh nhau đơn thuần giữa các sự vật không có tác động qua lại nào.",
   "Sự giống nhau hoàn toàn giữa các sự vật về tất cả các mặt và thuộc tính.",
   "Sự tách biệt tuyệt đối giữa các sự vật trong toàn bộ quá trình tồn tại của chúng."
  ],
  "a": 0
 },
 {
  "n": 54,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Cơ sở của tính phổ biến của mối liên hệ là gì?",
  "o": [
   "Tính thống nhất vật chất của thế giới.",
   "Tính thống nhất tinh thần của thế giới.",
   "Tính bất biến tuyệt đối của sự vật.",
   "Tính tùy ý trong cảm giác con người."
  ],
  "a": 0
 },
 {
  "n": 55,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Tính khách quan của mối liên hệ có nghĩa là gì?",
  "o": [
   "Mối liên hệ vốn có, không do ý muốn con người tạo ra.",
   "Mối liên hệ chỉ có khi con người chủ động nghĩ về nó.",
   "Mối liên hệ xuất hiện tùy theo sở thích của mỗi cá nhân.",
   "Mối liên hệ do ý niệm tuyệt đối áp đặt cho mọi sự vật."
  ],
  "a": 0
 },
 {
  "n": 56,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Lựa chọn câu đúng nhất theo quan điểm của chủ nghĩa duy vật biện chứng",
  "o": [
   "Mối liên hệ của sự vật hiện tượng không chỉ diễn ra giữa các sự vật hiện tượng mà còn diễn ra ngay trong sự vật hiện tượng.",
   "Mối liên hệ chỉ diễn ra giữa các sự vật hiện tượng với nhau còn trong bản thân sự vật hiện tượng không có sự liên hệ.",
   "Mối liên hệ của sự vật hiện tượng chỉ do ý chí con người tạo ra còn bản thân sự vật hiện tượng không có sự liên hệ.",
   "Tất cả các câu đều sai"
  ],
  "a": 0
 },
 {
  "n": 57,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Các mối liên hệ có vai trò và hình thức khác nhau tùy đối tượng, điều kiện. Điều này thể hiện tính chất nào?",
  "o": [
   "Tính đa dạng của mối liên hệ.",
   "Tính bất biến của mối liên hệ.",
   "Tính tùy ý của mối liên hệ.",
   "Tính siêu nhiên của mối liên hệ."
  ],
  "a": 0
 },
 {
  "n": 58,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Cơ sở lý luận của quan điểm toàn diện là:",
  "o": [
   "Nguyên lý về mối liên hệ phổ biến.",
   "Nguyên lý về sự phát triển.",
   "Quy luật phủ định của phủ định.",
   "Quy luật mâu thuẫn."
  ],
  "a": 0
 },
 {
  "n": 59,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Nguyên tắc toàn diện yêu cầu xem xét đối tượng như thế nào?",
  "o": [
   "Trong chỉnh thể các mối liên hệ, đồng thời xác định trọng tâm phân tích.",
   "Trong chỉnh thể các mối liên hệ, đồng thời coi mọi liên hệ ngang nhau.",
   "Trong một mối liên hệ riêng biệt, đồng thời bỏ qua những liên hệ khác.",
   "Trong một trạng thái bất biến, đồng thời tách khỏi hoàn cảnh tồn tại cụ thể."
  ],
  "a": 0
 },
 {
  "n": 60,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Khi đánh giá kết quả học tập, chỉ căn cứ một điểm kiểm tra mà bỏ qua toàn bộ quá trình là biểu hiện nào?",
  "o": [
   "Cách nhìn phiến diện trong đánh giá.",
   "Cách nhìn toàn diện trong đánh giá.",
   "Cách nhìn hệ thống trong đánh giá.",
   "Cách nhìn phát triển trong đánh giá."
  ],
  "a": 0
 },
 {
  "n": 61,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Phát triển được chủ nghĩa duy vật biện chứng hiểu như thế nào?",
  "o": [
   "Vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn.",
   "Vận động theo mọi hướng bất kể có thay đổi trình độ tổ chức.",
   "Vận động chỉ làm tăng quy mô nhưng không đổi trình độ tổ chức.",
   "Vận động lặp lại nguyên trạng mà không xuất hiện yếu tố mới."
  ],
  "a": 0
 },
 {
  "n": 62,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Quan hệ giữa vận động và phát triển được hiểu như thế nào?",
  "o": [
   "Phát triển là một trường hợp đặc biệt của vận động.",
   "Vận động là một trường hợp đặc biệt của phát triển.",
   "Mọi sự vận động đều đồng nhất với quá trình phát triển.",
   "Mọi sự phát triển đều tách rời khỏi quá trình vận động."
  ],
  "a": 0
 },
 {
  "n": 63,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Nguồn gốc khách quan của sự phát triển nằm ở đâu?",
  "o": [
   "Trong những mâu thuẫn bên trong của sự vật.",
   "Trong ý muốn thuần túy của chủ thể nhận thức.",
   "Trong ý niệm tuyệt đối ngoài thế giới vật chất.",
   "Trong sự đứng im tuyệt đối của mọi sự vật."
  ],
  "a": 0
 },
 {
  "n": 64,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Tính phổ biến của sự phát triển thể hiện ở đâu?",
  "o": [
   "Trong cả tự nhiên, xã hội và tư duy.",
   "Chỉ trong tự nhiên, không trong xã hội hay tư duy.",
   "Chỉ trong xã hội, không trong tự nhiên hay tư duy.",
   "Chỉ trong tư duy, không trong tự nhiên hay xã hội."
  ],
  "a": 0
 },
 {
  "n": 65,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Tính kế thừa của sự phát triển được hiểu như thế nào?",
  "o": [
   "Cái mới giữ lại và cải tạo những yếu tố tích cực của cái cũ.",
   "Cái mới loại bỏ toàn bộ mọi yếu tố vốn có trong cái cũ.",
   "Cái mới bảo tồn nguyên vẹn mọi yếu tố vốn có trong cái cũ.",
   "Cái mới chỉ đổi tên mà giữ nguyên bản chất của cái cũ."
  ],
  "a": 0
 },
 {
  "n": 66,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Trong xã hội sự phát triển biểu hiện ra như thế nào?",
  "o": [
   "Sự thay thế chế độ xã hội này bằng một chế độ xã hội khác cao hơn dân chủ, văn minh hơn",
   "Sự xuất hiện các hợp chất mới",
   "Sự xuất hiện các giống loài động vật, thực vật mới thích ứng tốt hơn với môi trường",
   "Sự thay thế cấu trúc xã hội"
  ],
  "a": 0
 },
 {
  "n": 67,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Cơ sở lý luận của quan điểm phát triển là:",
  "o": [
   "Nguyên lý về sự phát triển.",
   "Nguyên lý về mối liên hệ phổ biến.",
   "Nguyên lý về sự tồn tại khách quan của thế giới.",
   "Nguyên lý ý thức tác động đến vật chất."
  ],
  "a": 0
 },
 {
  "n": 68,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Một quá trình có bước lùi tạm thời nhưng xu hướng chung vẫn tiến lên. Cần đánh giá thế nào?",
  "o": [
   "Xem xét toàn bộ quá trình và xu hướng vận động chủ yếu.",
   "Căn cứ riêng bước lùi để phủ nhận toàn bộ sự phát triển.",
   "Căn cứ riêng thời điểm đầu để khẳng định sự bất biến lâu dài.",
   "Bỏ qua mọi bước lùi để cho rằng phát triển luôn thẳng tắp."
  ],
  "a": 0
 },
 {
  "n": 69,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "“Trong quá trình xây dựng đại học số, cần kế thừa những giá trị của giáo dục truyền thống nhưng phải đổi mới phương pháp dạy học, ứng dụng công nghệ và phát triển năng lực người học”. Đây là quan điểm:",
  "o": [
   "Phát triển",
   "Bảo thủ",
   "Định kiến",
   "Truyền thống"
  ],
  "a": 0
 },
 {
  "n": 70,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Quan điểm cho rằng: “Phụ nữ chỉ nên làm công việc nội trợ, không phù hợp với các vị trí lãnh đạo”. Đây là quan điểm:",
  "o": [
   "Định kiến",
   "Phát triển",
   "Biện chứng",
   "Hợp khoa học."
  ],
  "a": 0
 },
 {
  "n": 71,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Cơ sở lý luận của quan điểm lịch sử - cụ thể là:",
  "o": [
   "Nguyên lý về mối liên hệ phổ biến.",
   "Nguyên lý về sự phát triển.",
   "Nguyên lý về sự tồn tại khách quan của thế giới vật chất.",
   "Nguyên lý về tính đa dạng, phong phú của thế giới vật chất."
  ],
  "a": 0
 },
 {
  "n": 72,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Một nhóm sinh viên khi phân tích sự thất bại của một chính sách kinh tế đã chỉ ra rằng: Người ban hành chính sách chỉ mang nguyên lý chung áp dụng vào thực tế mà không tính đến \"kinh nghiệm cụ thể của lịch sử\" và hoàn cảnh thực tại. Theo triết học Mác - Lênin, người ban hành chính sách đã mắc phải sai lầm gì?",
  "o": [
   "Vi phạm nguyên tắc lịch sử - cụ thể, sa vào chủ nghĩa giáo điều khi vận dụng lý luận.",
   "Vi phạm nguyên tắc khách quan, sa vào chủ nghĩa duy tâm chủ quan.",
   "Vi phạm nguyên tắc phát triển, sa vào chủ nghĩa bảo thủ, trì trệ.",
   "Vi phạm nguyên tắc toàn diện, sa vào thuật ngụy biện và chiết trung."
  ],
  "a": 0
 },
 {
  "n": 73,
  "p": "Phần II Phép biện chứng và các nguyên tắc phương pháp luận",
  "q": "Một giải pháp từng có hiệu quả nay không còn phù hợp. Cách xử lý theo nguyên tắc lịch sử – cụ thể là gì?",
  "o": [
   "Đánh giá điều kiện mới và điều chỉnh cách vận dụng giải pháp.",
   "Giữ nguyên cách làm cũ vì hiệu quả trước đây đã được xác nhận.",
   "Bỏ mọi kinh nghiệm cũ vì hiện tại đã có những điều kiện khác.",
   "Chọn giải pháp tùy ý vì mỗi hoàn cảnh đều không thể nghiên cứu."
  ],
  "a": 0
 },
 {
  "n": 74,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Phạm trù cái riêng dùng để chỉ nội dung nào?",
  "o": [
   "Một sự vật hoặc hiện tượng nhất định.",
   "Một thuộc tính lặp lại ở nhiều sự vật.",
   "Một đặc điểm chỉ có ở một sự vật.",
   "Một quy luật chung của mọi sự vật."
  ],
  "a": 0
 },
 {
  "n": 75,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Cái chung là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Những thuộc tính lặp lại ở nhiều sự vật, hiện tượng.",
   "Những thuộc tính chỉ có ở một sự vật, hiện tượng.",
   "Những sự vật cụ thể trong một hoàn cảnh xác định.",
   "Những ý muốn cá nhân không liên hệ với hiện thực."
  ],
  "a": 0
 },
 {
  "n": 76,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Cái đơn nhất là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Đặc điểm chỉ có ở một cái riêng, không lặp lại ở cái khác.",
   "Đặc điểm chung có ở nhiều cái riêng, lặp lại ở các cái khác.",
   "Toàn bộ một sự vật riêng lẻ trong một hoàn cảnh lịch sử xác định.",
   "Toàn bộ quy luật chung chi phối mọi sự vật trong thế giới khách quan."
  ],
  "a": 0
 },
 {
  "n": 77,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Quan hệ giữa cái chung và cái riêng được hiểu như thế nào?",
  "o": [
   "Cái chung tồn tại trong cái riêng, thông qua cái riêng.",
   "Cái chung tồn tại ngoài cái riêng, độc lập với cái riêng.",
   "Cái riêng chỉ là tên gọi, không có tồn tại khách quan.",
   "Cái riêng luôn đồng nhất với mọi thuộc tính của cái chung."
  ],
  "a": 0
 },
 {
  "n": 78,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Vì sao cái riêng phong phú hơn cái chung?",
  "o": [
   "Cái riêng bao gồm cả cái chung và cái đơn nhất.",
   "Cái riêng tồn tại hoàn toàn bên ngoài mọi cái chung.",
   "Cái riêng chỉ bao gồm những thuộc tính của cái chung.",
   "Cái riêng không có bất kỳ thuộc tính riêng biệt nào."
  ],
  "a": 0
 },
 {
  "n": 79,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Muốn nhận thức cái chung, cần tiến hành theo hướng nào?",
  "o": [
   "Nghiên cứu các cái riêng và khái quát những thuộc tính chung.",
   "Tách khỏi các cái riêng và dựa vào ý muốn riêng mình.",
   "Chỉ nghiên cứu một đặc điểm cá biệt rồi coi là phổ biến.",
   "Đồng nhất mọi cái riêng mà không phân tích sự khác biệt."
  ],
  "a": 0
 },
 {
  "n": 80,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Vận dụng một nguyên lý chung vào từng trường hợp cụ thể đòi hỏi điều gì?",
  "o": [
   "Điều chỉnh hình thức vận dụng phù hợp đặc điểm từng trường hợp.",
   "Giữ nguyên hình thức vận dụng bất kể đặc điểm từng trường hợp.",
   "Bỏ nội dung nguyên lý chung vì mọi trường hợp đều khác nhau.",
   "Coi mỗi trường hợp riêng đều không chịu một quy luật chung nào."
  ],
  "a": 0
 },
 {
  "n": 81,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Hai sinh viên cùng tuân thủ quy chế đào tạo nhưng có những đặc điểm cá nhân khác nhau. Nhận định nào thể hiện đúng quan hệ giữa cái riêng và cái chung?",
  "o": [
   "Mỗi sinh viên là cái riêng; những quy định cùng tuân thủ thể hiện cái chung.",
   "Mỗi sinh viên là cái chung; những quy định cùng tuân thủ thể hiện cái riêng.",
   "Mỗi sinh viên là cái riêng; những quy định cùng tuân thủ tồn tại ngoài cái riêng.",
   "Mỗi sinh viên là cái chung; những đặc điểm cá nhân không có cơ sở hiện thực."
  ],
  "a": 0
 },
 {
  "n": 82,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Nguyên nhân là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Sự tương tác giữa các mặt hoặc sự vật gây ra biến đổi.",
   "Sự kế tiếp về thời gian giữa các sự vật không có tác động.",
   "Sự tương đồng về hình thức giữa các sự vật không có liên hệ.",
   "Sự xuất hiện đồng thời giữa các hiện tượng không có ảnh hưởng."
  ],
  "a": 0
 },
 {
  "n": 83,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Kết quả là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Những biến đổi xuất hiện do sự tương tác mang tính nguyên nhân.",
   "Những biến đổi được hình dung nhưng chưa có cơ sở thực tế.",
   "Những điều kiện có sẵn trước khi sự tương tác được thực hiện.",
   "Những đặc điểm riêng biệt không có liên hệ với sự tương tác."
  ],
  "a": 0
 },
 {
  "n": 84,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Vì sao hiện tượng xảy ra trước chưa chắc là nguyên nhân của hiện tượng xảy ra sau?",
  "o": [
   "Quan hệ nhân quả đòi hỏi sự tác động sinh ra kết quả.",
   "Quan hệ nhân quả chỉ cần có sự kế tiếp về thời gian.",
   "Quan hệ nhân quả không cần xét sự tác động giữa các hiện tượng.",
   "Quan hệ nhân quả chỉ do chủ thể tự đặt ra trong tư duy."
  ],
  "a": 0
 },
 {
  "n": 85,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Ngày và đêm kế tiếp nhau nhưng không trực tiếp sinh ra nhau. Trường hợp này cho thấy điều gì?",
  "o": [
   "Kế tiếp về thời gian chưa đủ xác lập quan hệ nhân quả.",
   "Kế tiếp về thời gian luôn đủ xác lập quan hệ nhân quả.",
   "Mọi hiện tượng lặp lại đều không có nguyên nhân khách quan nào.",
   "Mọi nguyên nhân đều xuất hiện sau kết quả mà nó sinh ra."
  ],
  "a": 0
 },
 {
  "n": 86,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Nhận định nào đúng về quan hệ giữa nguyên nhân và kết quả?",
  "o": [
   "Một kết quả có thể được tạo nên bởi nhiều nguyên nhân.",
   "Một kết quả chỉ có thể được tạo nên bởi một nguyên nhân.",
   "Một nguyên nhân luôn sinh ra kết quả giống nhau bất kể điều kiện.",
   "Một nguyên nhân không thể có liên hệ với nhiều kết quả khác nhau."
  ],
  "a": 0
 },
 {
  "n": 87,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Sự chuyển hóa giữa nguyên nhân và kết quả được hiểu như thế nào?",
  "o": [
   "Kết quả ở quan hệ này có thể là nguyên nhân ở quan hệ khác.",
   "Kết quả luôn đồng thời là nguyên nhân trực tiếp sinh ra chính nó.",
   "Nguyên nhân luôn xuất hiện sau kết quả trong cùng một quan hệ xác định.",
   "Nguyên nhân và kết quả không thể thay đổi vai trò trong mọi quan hệ."
  ],
  "a": 0
 },
 {
  "n": 88,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Khi tìm nguyên nhân của kết quả học tập thấp, cách làm nào phù hợp?",
  "o": [
   "Phân tích nhiều nhân tố và xác định nguyên nhân chủ yếu.",
   "Quy mọi trường hợp vào một nguyên nhân có sẵn duy nhất.",
   "Coi hiện tượng xảy ra trước đều là nguyên nhân quyết định.",
   "Chỉ tìm nguyên nhân bên ngoài mà bỏ qua hoạt động người học."
  ],
  "a": 0
 },
 {
  "n": 89,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Tất nhiên là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Cái do nguyên nhân cơ bản bên trong quy định, phải xảy ra trong điều kiện nhất định.",
   "Cái do sự gặp gỡ bên ngoài quy định, có thể xảy ra hoặc không xảy ra.",
   "Cái chỉ tồn tại trong dự đoán cá nhân, không có cơ sở khách quan xác định.",
   "Cái luôn tồn tại bất biến tuyệt đối, không chịu tác động của điều kiện lịch sử."
  ],
  "a": 0
 },
 {
  "n": 90,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Ngẫu nhiên là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Cái có thể xảy ra hoặc không, do hoàn cảnh không bản chất quy định.",
   "Cái nhất thiết phải xảy ra, do nguyên nhân cơ bản bên trong quy định.",
   "Cái không có bất kỳ nguyên nhân nào, xuất hiện hoàn toàn ngoài mọi liên hệ.",
   "Cái chỉ xuất hiện trong tưởng tượng, không có tồn tại trong thế giới khách quan."
  ],
  "a": 0
 },
 {
  "n": 91,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Theo chủ nghĩa duy vật biện chứng, quan hệ giữa tất nhiên và ngẫu nhiên là gì?",
  "o": [
   "Tất nhiên biểu hiện qua ngẫu nhiên; ngẫu nhiên bổ sung cho tất nhiên.",
   "Tất nhiên loại bỏ ngẫu nhiên; ngẫu nhiên không tồn tại trong hiện thực.",
   "Tất nhiên tồn tại cô lập; ngẫu nhiên không có liên hệ với tất nhiên.",
   "Tất nhiên chỉ là cảm giác; ngẫu nhiên quyết định mọi quy luật khách quan."
  ],
  "a": 0
 },
 {
  "n": 92,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Vai trò của ngẫu nhiên đối với quá trình phát triển được hiểu như thế nào?",
  "o": [
   "Có thể ảnh hưởng đến tốc độ và hình thức biểu hiện của phát triển.",
   "Luôn quyết định toàn bộ bản chất và mọi quy luật của sự phát triển.",
   "Không có bất kỳ ảnh hưởng nào đến quá trình vận động của sự vật.",
   "Chỉ có ý nghĩa trong tư duy, không tồn tại trong hiện thực khách quan."
  ],
  "a": 0
 },
 {
  "n": 93,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Khi xây dựng kế hoạch, cần ứng xử với các yếu tố ngẫu nhiên như thế nào?",
  "o": [
   "Dựa vào cái tất nhiên, đồng thời dự kiến những tình huống ngẫu nhiên.",
   "Chỉ dựa vào cái ngẫu nhiên, không cần nghiên cứu quy luật khách quan.",
   "Loại bỏ mọi dự phòng, vì ngẫu nhiên không tồn tại trong hiện thực.",
   "Coi mọi rủi ro ngẫu nhiên đều tất yếu xảy ra với xác suất bằng nhau."
  ],
  "a": 0
 },
 {
  "n": 94,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Phạm trù triết học nào dùng để chỉ tổng hợp tất cả những mặt, những yếu tố, những quá trình tạo nên sự vật?",
  "o": [
   "Nội dung",
   "Bản chất",
   "Hiện thực",
   "Mục đích"
  ],
  "a": 0
 },
 {
  "n": 95,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Hình thức là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Phương thức tồn tại, phát triển và hệ thống liên hệ tương đối bền vững giữa các yếu tố nội dung.",
   "Tổng hợp mọi mặt, yếu tố và quá trình trực tiếp tạo thành nội dung của một sự vật nhất định.",
   "Tổng hợp những liên hệ tất nhiên bên trong quy định bản chất và sự vận động của một sự vật.",
   "Tập hợp những khả năng chưa xảy ra nhưng có cơ sở trở thành hiện thực trong các điều kiện thích hợp."
  ],
  "a": 0
 },
 {
  "n": 96,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Vai trò quyết định trong quan hệ giữa nội dung và hình thức thuộc về yếu tố nào?",
  "o": [
   "Nội dung quyết định hình thức của sự vật.",
   "Hình thức quyết định toàn bộ nội dung của sự vật.",
   "Hình thức tồn tại độc lập với nội dung sự vật.",
   "Nội dung tồn tại hoàn toàn ngoài hình thức sự vật."
  ],
  "a": 0
 },
 {
  "n": 97,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Hình thức tác động trở lại nội dung như thế nào?",
  "o": [
   "Có thể thúc đẩy hoặc kìm hãm sự phát triển của nội dung.",
   "Luôn thúc đẩy nội dung bất kể mức độ phù hợp giữa chúng.",
   "Luôn kìm hãm nội dung bất kể mức độ phù hợp giữa chúng.",
   "Không có ảnh hưởng nào đối với sự phát triển của nội dung."
  ],
  "a": 0
 },
 {
  "n": 98,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Một nội dung có thể được biểu hiện qua nhiều hình thức. Điều này đòi hỏi cách làm nào?",
  "o": [
   "Lựa chọn hình thức phù hợp với nội dung và điều kiện thực tế.",
   "Giữ nguyên một hình thức duy nhất bất kể nội dung và hoàn cảnh.",
   "Đánh giá nội dung chỉ qua vẻ đẹp bên ngoài của một hình thức.",
   "Tách nội dung khỏi mọi phương thức tồn tại trong hiện thực khách quan."
  ],
  "a": 0
 },
 {
  "n": 99,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Một bài thuyết trình có thiết kế đẹp nhưng thiếu luận cứ và thông tin chính xác. Cách đánh giá nào phù hợp?",
  "o": [
   "Hình thức trình bày không thể thay thế chất lượng nội dung.",
   "Hình thức trình bày luôn quyết định tính đúng đắn của nội dung.",
   "Hình thức trình bày đẹp đủ bảo đảm giá trị khoa học toàn bài.",
   "Hình thức trình bày không có bất kỳ ảnh hưởng nào đến tiếp nhận."
  ],
  "a": 0
 },
 {
  "n": 100,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Bản chất là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Tổng thể liên hệ khách quan, tất nhiên bên trong, quy định vận động của đối tượng.",
   "Tổng thể biểu hiện bên ngoài có thể quan sát trực tiếp trong một thời điểm riêng lẻ.",
   "Tổng thể yếu tố ngẫu nhiên bên ngoài không có liên hệ với sự tồn tại của đối tượng.",
   "Tổng thể cảm giác cá nhân không có cơ sở khách quan từ chính đối tượng được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 101,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Hiện tượng là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Sự biểu hiện ra bên ngoài của bản chất sự vật.",
   "Sự tồn tại tuyệt đối tách rời khỏi bản chất sự vật.",
   "Sự tưởng tượng chủ quan không có liên hệ với sự vật.",
   "Sự đồng nhất nguyên vẹn mọi liên hệ bên trong sự vật."
  ],
  "a": 0
 },
 {
  "n": 102,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Quan hệ giữa bản chất và hiện tượng được hiểu như thế nào?",
  "o": [
   "Bản chất biểu hiện qua hiện tượng; hiện tượng biểu hiện bản chất.",
   "Bản chất tồn tại ngoài hiện tượng; hiện tượng không thể phản ánh bản chất.",
   "Bản chất luôn đồng nhất hiện tượng; hiện tượng không có đặc điểm riêng.",
   "Bản chất chỉ là tưởng tượng; hiện tượng mới có sự tồn tại khách quan."
  ],
  "a": 0
 },
 {
  "n": 103,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "So với hiện tượng, bản chất có đặc điểm nào?",
  "o": [
   "Tương đối ổn định hơn nhưng vẫn có thể biến đổi.",
   "Tuyệt đối bất biến và không bao giờ có biến đổi.",
   "Luôn biến đổi nhanh hơn mọi hình thức biểu hiện bên ngoài.",
   "Hoàn toàn phụ thuộc ý muốn riêng của chủ thể quan sát."
  ],
  "a": 0
 },
 {
  "n": 104,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Vì sao nghiên cứu khoa học không thể chỉ dừng ở biểu hiện bên ngoài?",
  "o": [
   "Hiện tượng có thể biểu hiện bản chất dưới hình thức bị cải biến.",
   "Hiện tượng hoàn toàn không có bất kỳ liên hệ nào với bản chất.",
   "Hiện tượng luôn thể hiện đầy đủ mọi liên hệ bản chất bên trong.",
   "Hiện tượng chỉ tồn tại trong ý thức riêng của mỗi người nghiên cứu."
  ],
  "a": 0
 },
 {
  "n": 105,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Một doanh nghiệp có doanh thu tăng trong một tháng nhưng hiệu quả dài hạn chưa được xác định. Cách nhận định nào phù hợp?",
  "o": [
   "Phân tích thêm nhiều biểu hiện để làm rõ bản chất hoạt động.",
   "Coi một số liệu riêng lẻ đủ chứng minh hiệu quả dài hạn.",
   "Phủ nhận hoàn toàn ý nghĩa của mọi số liệu đang được quan sát.",
   "Khẳng định doanh thu tháng tăng luôn đồng nhất với phát triển bền vững."
  ],
  "a": 0
 },
 {
  "n": 106,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Khả năng là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Cái chưa xảy ra nhưng sẽ xảy ra khi có đầy đủ những điều kiện thích hợp.",
   "Cái đang tồn tại trong thực tế với những điều kiện hiện có của chính sự vật.",
   "Cái được tưởng tượng tùy ý mà không có bất kỳ cơ sở thực tế khách quan nào.",
   "Cái đã chấm dứt tồn tại và không thể có những điều kiện cho sự xuất hiện lại."
  ],
  "a": 0
 },
 {
  "n": 107,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Hiện thực là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Cái đang có, đang tồn tại trong thực tế.",
   "Cái chưa có, chỉ là khả năng tương lai.",
   "Cái không thể có trong mọi điều kiện thực tế.",
   "Cái được giả định nhưng chưa có cơ sở tồn tại."
  ],
  "a": 0
 },
 {
  "n": 108,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Khả năng được hình thành do quy luật vận động nội tại của sự vật quy định thì được gọi là:",
  "o": [
   "Khả năng tất nhiên.",
   "Khả năng thực tế.",
   "Khả năng ngẫu nhiên.",
   "Khả năng nội tại."
  ],
  "a": 0
 },
 {
  "n": 109,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Một khả năng chuyển thành hiện thực khi nào?",
  "o": [
   "Khi có đầy đủ những điều kiện cần thiết cho sự chuyển hóa.",
   "Khi có mong muốn của chủ thể thay cho mọi điều kiện khách quan.",
   "Khi có tên gọi rõ ràng mà không cần bất kỳ cơ sở thực tế.",
   "Khi có sự khẳng định của số đông bất kể các điều kiện khách quan."
  ],
  "a": 0
 },
 {
  "n": 110,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Quan hệ giữa khả năng và hiện thực được hiểu như thế nào?",
  "o": [
   "Khả năng thành hiện thực khi đủ điều kiện; hiện thực mới phát sinh các khả năng mới.",
   "Khả năng thành hiện thực khi đủ điều kiện; hiện thực mới chấm dứt mọi khả năng mới.",
   "Khả năng tồn tại ngoài mọi hiện thực; hiện thực không liên hệ với bất kỳ khả năng nào.",
   "Khả năng chỉ là mong muốn riêng; hiện thực được sinh ra từ ý muốn của từng cá nhân."
  ],
  "a": 0
 },
 {
  "n": 111,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là đúng?",
  "o": [
   "Trong hoạt động thực tiễn phải dựa vào hiện thực, đồng thời phải tính đến khả năng",
   "Trong hoạt động thực tiễn phải dựa vào khả năng",
   "Trong hoạt động thực tiễn phải dựa vào hiện thực, không cần tính đến khả năng",
   "Hoạt động thực tiễn không bao hàm hoạt động sáng tạo"
  ],
  "a": 0
 },
 {
  "n": 112,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Một dự án có cơ sở kỹ thuật khả thi nhưng chưa đủ vốn và nhân lực triển khai. Cần nhận định thế nào?",
  "o": [
   "Dự án có khả năng thực hiện nhưng cần bổ sung điều kiện cần thiết.",
   "Dự án đã là hiện thực hoàn chỉnh vì mục tiêu được xác định rõ.",
   "Dự án không thể thành hiện thực trong bất kỳ điều kiện khách quan nào.",
   "Dự án sẽ tự thành hiện thực mà không cần thêm vốn và nhân lực."
  ],
  "a": 0
 },
 {
  "n": 113,
  "p": "Phần III Các cặp phạm trù cơ bản của phép biện chứng duy vật",
  "q": "Khi một đối tượng chứa nhiều khả năng phát triển, cách lựa chọn phù hợp là gì?",
  "o": [
   "Đánh giá cơ sở, điều kiện và chủ động thúc đẩy khả năng phù hợp.",
   "Coi mọi khả năng đều chắc chắn xảy ra trong cùng một thời điểm.",
   "Chọn khả năng chỉ theo mong muốn mà không xem xét cơ sở thực tế.",
   "Chờ mọi khả năng tự chuyển hóa rồi mới xác định mục tiêu hành động."
  ],
  "a": 0
 },
 {
  "n": 114,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Quy luật vạch ra cách thức của sự phát triển là:",
  "o": [
   "Quy luật từ những sự thay đổi về lượng thành những sự thay đổi về chất và ngược lại.",
   "Quy luật thống nhất và đấu tranh của các mặt đối lập.",
   "Quy luật phủ định của phủ định.",
   "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất."
  ],
  "a": 0
 },
 {
  "n": 115,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Chất của sự vật được hiểu như thế nào?",
  "o": [
   "Tính quy định khách quan, thể hiện sự thống nhất hữu cơ các thuộc tính.",
   "Tính quy định về số lượng các bộ phận, quy mô và nhịp độ vận động.",
   "Giới hạn thay đổi về lượng chưa dẫn đến sự thay đổi chất căn bản.",
   "Điểm giới hạn thay đổi về lượng bắt đầu dẫn đến sự thay đổi chất."
  ],
  "a": 0
 },
 {
  "n": 116,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là sai?",
  "o": [
   "Chất đồng nhất với thuộc tính",
   "Chất là tính quy định vốn có của sự vật",
   "Chất là tổng hợp hữu cơ các thuộc tính của sự vật nói lên sự vật là cái gì",
   "Chất là cái để phân biệt nó với cái khác"
  ],
  "a": 0
 },
 {
  "n": 117,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là sai?",
  "o": [
   "Chất tồn tại khách quan bên ngoài sự vật",
   "Chất tồn tại khách quan gắn liền với sự vật",
   "Không có chất thuần tuý bên ngoài sự vật",
   "Chất là cái vốn có của sự vật"
  ],
  "a": 0
 },
 {
  "n": 118,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Tính quy định nói lên quy mô trình độ phát triển của sự vật được gọi là gì?",
  "o": [
   "Lượng",
   "Chất",
   "Độ",
   "Điểm nút"
  ],
  "a": 0
 },
 {
  "n": 119,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Độ là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Khoảng giới hạn biến đổi lượng chưa làm thay đổi chất căn bản của sự vật.",
   "Điểm giới hạn biến đổi lượng bắt đầu làm thay đổi chất căn bản của sự vật.",
   "Giai đoạn chuyển hóa chất do những thay đổi lượng trước đó của sự vật gây nên.",
   "Tính quy định quy mô và trình độ phát triển vốn có của sự vật, hiện tượng."
  ],
  "a": 0
 },
 {
  "n": 120,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Điểm nút là phạm trù dùng để chỉ nội dung nào?",
  "o": [
   "Giới hạn mà biến đổi về lượng bắt đầu dẫn đến biến đổi về chất.",
   "Khoảng mà biến đổi về lượng chưa dẫn đến biến đổi về chất sự vật.",
   "Quá trình tích lũy về lượng diễn ra trong toàn bộ thời gian tồn tại.",
   "Sự thống nhất thuộc tính làm sự vật phân biệt với các sự vật khác."
  ],
  "a": 0
 },
 {
  "n": 121,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Phạm trù nói lên bước ngoặt của sự thay đổi về lượng đưa đến sự thay đổi về chất là:",
  "o": [
   "Bước nhảy.",
   "Độ.",
   "Điểm nút.",
   "Đột biến."
  ],
  "a": 0
 },
 {
  "n": 122,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Quan hệ giữa độ, điểm nút và bước nhảy được hiểu như thế nào?",
  "o": [
   "Lượng đạt điểm nút, có điều kiện thích hợp, bước nhảy phá vỡ độ cũ.",
   "Lượng còn trong độ cũ, chất lập tức biến đổi mà không cần điểm nút.",
   "Chất thay đổi tùy ý, không cần tích lũy lượng hay thực hiện bước nhảy.",
   "Độ luôn tồn tại bất biến, lượng không đổi và chất không có chuyển hóa."
  ],
  "a": 0
 },
 {
  "n": 123,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là sai?",
  "o": [
   "Trong giới hạn của độ sự thay đổi của lượng đều đưa đến sự thay đổi về chất của sự vật",
   "Trong giới hạn của độ sự thay đổi của lượng chưa làm cho chất của sự vật biến đổi",
   "Chỉ khi lượng đạt đến giới hạn của độ mới làm cho chất của sự vật thay đổi",
   "Khi bước nhảy được thực hiện thì sự vật chuyển hóa"
  ],
  "a": 0
 },
 {
  "n": 124,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Khi chất mới hình thành, nó tác động đến lượng như thế nào?",
  "o": [
   "Quy định quy mô, nhịp độ và cách thức biến đổi lượng mới.",
   "Không có bất kỳ tác động nào đến biến đổi lượng của sự vật.",
   "Làm lượng ngừng biến đổi vĩnh viễn trong mọi điều kiện tiếp theo.",
   "Làm lượng tồn tại độc lập hoàn toàn với chất mới của sự vật."
  ],
  "a": 0
 },
 {
  "n": 125,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Sự phân biệt chất và lượng có đặc điểm nào?",
  "o": [
   "Có tính tương đối, tùy quan hệ cụ thể được xem xét.",
   "Có tính tuyệt đối, không phụ thuộc quan hệ được xem xét.",
   "Chỉ có tính chủ quan, không có cơ sở trong sự vật.",
   "Chỉ có tính hình thức, không có ý nghĩa đối với nhận thức."
  ],
  "a": 0
 },
 {
  "n": 126,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Bước nhảy toàn bộ khác bước nhảy cục bộ ở tiêu chí nào?",
  "o": [
   "Phạm vi biến đổi về chất của sự vật.",
   "Thời điểm xuất hiện ban đầu của sự vật.",
   "Vị trí tồn tại trong không gian của sự vật.",
   "Số lượng nguyên nhân bên ngoài của sự vật."
  ],
  "a": 0
 },
 {
  "n": 127,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Bước nhảy dần dần được hiểu như thế nào?",
  "o": [
   "Thay đổi chất bằng tích lũy yếu tố chất mới và loại bỏ yếu tố chất cũ.",
   "Thay đổi lượng trong độ cũ nhưng không làm biến đổi chất căn bản của sự vật.",
   "Thay đổi tên gọi bên ngoài nhưng giữ nguyên toàn bộ chất căn bản của sự vật.",
   "Thay đổi vị trí trong không gian nhưng không làm biến đổi chất căn bản bên trong."
  ],
  "a": 0
 },
 {
  "n": 128,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Trong hoạt động thực tiễn, sai lầm của sự chủ quan nóng vội là do không tôn trọng quy luật nào?",
  "o": [
   "Quy luật lượng - chất",
   "Quy luật mâu thuẫn",
   "Quy luật phủ định của phủ định",
   "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng."
  ],
  "a": 0
 },
 {
  "n": 129,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Trong hoạt động thực tiễn sai lầm của trì trệ bảo thủ là do không tôn trọng quy luật nào của phép biện chứng duy vật?",
  "o": [
   "Quy luật lượng - chất",
   "Quy luật phủ định của phủ định",
   "Quy luật mâu thuẫn",
   "Quy luật tự nhiên"
  ],
  "a": 0,
  "guess": true
 },
 {
  "n": 130,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Một sinh viên muốn làm nghiên cứu chuyên sâu nhưng bỏ qua kiến thức nền và kỹ năng cơ bản. Cần rút ra bài học nào?",
  "o": [
   "Tích lũy kiến thức, kỹ năng trước khi thực hiện bước chuyển.",
   "Thực hiện bước chuyển ngay để thay thế mọi yêu cầu tích lũy.",
   "Chỉ tăng thời gian học mà không cần đổi phương pháp nghiên cứu.",
   "Chờ kết quả tự xuất hiện mà không cần hoạt động học tập."
  ],
  "a": 0
 },
 {
  "n": 131,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Một đơn vị hoàn thiện thử nghiệm, đủ nguồn lực nhưng liên tục trì hoãn đổi mới quy trình. Cần ứng xử thế nào?",
  "o": [
   "Chủ động thực hiện bước nhảy khi điều kiện đã chín muồi.",
   "Tiếp tục trì hoãn vô thời hạn để giữ nguyên mọi quy trình.",
   "Bỏ toàn bộ kết quả thử nghiệm để bắt đầu lại từ đầu.",
   "Coi mọi thay đổi quy trình đều không cần các điều kiện thực tế."
  ],
  "a": 0
 },
 {
  "n": 132,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Việc các nguyên tử cacbon liên kết khác nhau tạo ra kim cương và than chì minh họa điều gì về chất?",
  "o": [
   "Chất phụ thuộc cả phương thức liên kết các yếu tố cấu thành.",
   "Chất chỉ phụ thuộc số lượng yếu tố mà không phụ thuộc liên kết.",
   "Chất tồn tại hoàn toàn ngoài mọi yếu tố cấu thành của vật thể.",
   "Chất chỉ do tên gọi chủ quan của con người quy định hoàn toàn."
  ],
  "a": 0
 },
 {
  "n": 133,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Quy luật được coi là hạt nhân của phép biện chứng duy vật là:",
  "o": [
   "Quy luật thống nhất và đấu tranh của các mặt đối lập",
   "Quy luật từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
   "Quy luật phủ định của phủ định",
   "Quy luật tự nhiên"
  ],
  "a": 0
 },
 {
  "n": 134,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Quy luật vạch ra nguồn gốc của sự phát triển là:",
  "o": [
   "Quy luật thống nhất và đấu tranh của các mặt đối lập.",
   "Quy luật từ những sự thay đổi về lượng thành những sự thay đổi về chất và ngược lại.",
   "Quy luật phủ định của phủ định.",
   "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất."
  ],
  "a": 0
 },
 {
  "n": 135,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Mặt đối lập được hiểu như thế nào trong một mâu thuẫn biện chứng?",
  "o": [
   "Những mặt có khuynh hướng trái ngược, liên hệ nhau trong cùng một chỉnh thể.",
   "Những mặt có khuynh hướng giống nhau, tồn tại hoàn toàn biệt lập với nhau.",
   "Những mặt bất kỳ khác nhau, không cần có liên hệ hoặc tác động qua lại.",
   "Những mặt do ý muốn tạo ra, không có cơ sở khách quan trong sự vật."
  ],
  "a": 0
 },
 {
  "n": 136,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Mâu thuẫn biện chứng là gì?",
  "o": [
   "Sự thống nhất và đấu tranh giữa các mặt đối lập trong cùng một chỉnh thể.",
   "Sự khác nhau bất kỳ giữa những đối tượng không có liên hệ với nhau.",
   "Sự nhầm lẫn trong suy luận do vi phạm các quy tắc của lôgíc hình thức.",
   "Sự bất đồng trong cách gọi tên mà không có cơ sở từ đối tượng thực tế."
  ],
  "a": 0
 },
 {
  "n": 137,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Thống nhất của hai mặt đối lập là:",
  "o": [
   "Sự nương tựa lẫn nhau, tồn tại không tách rời nhau, mặt này lấy mặt kia làm tiền đề cho sự tồn tại của mình và ngược lại.",
   "Sự bài trừ, gạt bỏ lẫn nhau giữa hai mặt đối lập",
   "Hai mặt đối lập có tính chất, đặc điểm, khuynh hướng phát triển trái ngược nhau",
   "Quá trình cái mới ra đời thay thế cái cũ"
  ],
  "a": 0
 },
 {
  "n": 138,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Đấu tranh của các mặt đối lập được hiểu như thế nào?",
  "o": [
   "Sự tác động theo hướng bài trừ, phủ định lẫn nhau.",
   "Sự tồn tại biệt lập, không có tác động qua lại.",
   "Sự giống nhau hoàn toàn, không còn khác biệt nội tại.",
   "Sự nương tựa thuần túy, không có khuynh hướng trái ngược."
  ],
  "a": 0
 },
 {
  "n": 139,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "So sánh tính chất của sự thống nhất và đấu tranh giữa các mặt đối lập, nhận định nào đúng?",
  "o": [
   "Thống nhất có tính tương đối; đấu tranh có tính tuyệt đối.",
   "Thống nhất có tính tuyệt đối; đấu tranh có tính tương đối.",
   "Thống nhất có tính tuyệt đối; đấu tranh hoàn toàn không tồn tại.",
   "Thống nhất hoàn toàn không tồn tại; đấu tranh chỉ mang tính chủ quan."
  ],
  "a": 0
 },
 {
  "n": 140,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Mâu thuẫn cơ bản được xác định theo tiêu chí nào?",
  "o": [
   "Quy định bản chất, tác động suốt quá trình tồn tại của sự vật.",
   "Nổi lên hàng đầu trong một giai đoạn phát triển nhất định của sự vật.",
   "Chỉ chi phối một phương diện, không quy định bản chất của sự vật.",
   "Chỉ tồn tại trong quan hệ giữa sự vật với những đối tượng bên ngoài."
  ],
  "a": 0
 },
 {
  "n": 141,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Mâu thuẫn chủ yếu được xác định theo tiêu chí nào?",
  "o": [
   "Nổi lên hàng đầu, chi phối các mâu thuẫn khác trong một giai đoạn.",
   "Tồn tại suốt mọi giai đoạn, luôn đồng nhất với mọi mâu thuẫn cơ bản.",
   "Xuất hiện ở bên ngoài, không ảnh hưởng các mâu thuẫn trong sự vật.",
   "Xuất hiện hoàn toàn ngẫu nhiên, không có vai trò trong một giai đoạn."
  ],
  "a": 0
 },
 {
  "n": 142,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Trong một doanh nghiệp đang gặp khủng hoảng tài chính, đâu là mâu thuẫn chủ yếu?",
  "o": [
   "Giữa chi phí quá cao và doanh thu quá thấp.",
   "Giữa các phòng ban.",
   "Giữa nhân viên và quản lý.",
   "Giữa doanh nghiệp với đối thủ cạnh tranh."
  ],
  "a": 0,
  "guess": true
 },
 {
  "n": 143,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Mâu thuẫn bên trong là gì?",
  "o": [
   "Sự tác động giữa các mặt đối lập trong chính sự vật.",
   "Sự tác động giữa sự vật với những sự vật ở bên ngoài.",
   "Sự khác nhau giữa tên gọi của sự vật trong các ngôn ngữ.",
   "Sự bất đồng giữa người quan sát về vị trí của sự vật."
  ],
  "a": 0
 },
 {
  "n": 144,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Việc phân chia mâu thuẫn bên trong và bên ngoài có đặc điểm nào?",
  "o": [
   "Có tính tương đối, phụ thuộc phạm vi đối tượng được xét.",
   "Có tính tuyệt đối, không phụ thuộc phạm vi đối tượng được xét.",
   "Chỉ có tính ngẫu nhiên, không có cơ sở từ đối tượng thực tế.",
   "Chỉ có tính chủ quan, không có ý nghĩa đối với nghiên cứu."
  ],
  "a": 0
 },
 {
  "n": 145,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Căn cứ phân biệt mâu thuẫn đối kháng và không đối kháng là gì?",
  "o": [
   "Tính chất đối lập của lợi ích cơ bản giữa các lực lượng xã hội.",
   "Mức độ gay gắt của mọi cuộc tranh luận giữa các cá nhân bất kỳ.",
   "Số lượng người tham gia bất kỳ hoạt động sinh hoạt xã hội nào.",
   "Thời gian tồn tại của mọi bất đồng trong sinh hoạt hằng ngày."
  ],
  "a": 0
 },
 {
  "n": 146,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Ý nghĩa phương pháp luận của quy luật mâu thuẫn đòi hỏi điều gì?",
  "o": [
   "Phân tích cụ thể từng mâu thuẫn và điều kiện giải quyết.",
   "Áp dụng cùng một cách giải quyết cho mọi loại mâu thuẫn.",
   "Phủ nhận mọi mâu thuẫn để duy trì sự ổn định tuyệt đối.",
   "Chỉ tìm mâu thuẫn bên ngoài và bỏ qua mâu thuẫn bên trong."
  ],
  "a": 0
 },
 {
  "n": 147,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Quy luật phủ định của phủ định chủ yếu chỉ ra nội dung nào của sự phát triển?",
  "o": [
   "Khuynh hướng phát triển và sự thống nhất giữa đổi mới với kế thừa.",
   "Nguồn gốc phát triển và sự thống nhất giữa các mặt đối lập bên trong.",
   "Cách thức phát triển và sự chuyển hóa giữa biến đổi lượng với chất.",
   "Quy mô phát triển và sự tăng đều về số lượng trong mọi điều kiện."
  ],
  "a": 0
 },
 {
  "n": 148,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Phủ định biện chứng được hiểu như thế nào?",
  "o": [
   "Sự phủ định tạo tiền đề và điều kiện cho phát triển.",
   "Sự xóa bỏ sạch mọi yếu tố không có bất kỳ kế thừa.",
   "Sự giữ nguyên mọi yếu tố bất kể chúng đã không phù hợp.",
   "Sự phá hủy tùy ý không liên hệ với mâu thuẫn bên trong."
  ],
  "a": 0
 },
 {
  "n": 149,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Hai đặc trưng cơ bản của phủ định biện chứng là gì?",
  "o": [
   "Tính khách quan và tính kế thừa.",
   "Tính chủ quan và tính bất biến.",
   "Tính ngẫu nhiên và tính biệt lập.",
   "Tính tuyệt đối và tính máy móc."
  ],
  "a": 0
 },
 {
  "n": 150,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng luận điểm nào sau đây là sai?",
  "o": [
   "Phủ định biện chứng phụ thuộc vào ý thức của con người",
   "Phủ định biện chứng có tính khách quan",
   "Phủ định biện chứng là kết quả giải quyết những mâu thuẫn bên trong sự vật",
   "Phủ định biện chứng có tính đa dạng, phong phú"
  ],
  "a": 0
 },
 {
  "n": 151,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Kế thừa biện chứng đòi hỏi xử lý những yếu tố của cái cũ như thế nào?",
  "o": [
   "Giữ lại có chọn lọc và cải tạo những yếu tố còn phù hợp.",
   "Giữ lại nguyên vẹn và tuyệt đối hóa tất cả yếu tố của cái cũ.",
   "Loại bỏ sạch mọi yếu tố bất kể giá trị tích cực của cái cũ.",
   "Chỉ thay tên gọi mà không điều chỉnh nội dung nào của cái cũ."
  ],
  "a": 0
 },
 {
  "n": 152,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Con đường phát triển của sự vật mà quy luật phủ định của phủ định vạch ra là con đường nào?",
  "o": [
   "Đường xoáy ốc đi lên",
   "Đường thẳng đi lên",
   "Đường tròn khép kín",
   "Đường mòn"
  ],
  "a": 0
 },
 {
  "n": 153,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Sự lặp lại trong quá trình phủ định của phủ định có đặc điểm nào?",
  "o": [
   "Lặp lại một số đặc điểm trên cơ sở mới cao hơn.",
   "Lặp lại toàn bộ nguyên trạng trên cơ sở cũ không đổi.",
   "Lặp lại ngẫu nhiên không có liên hệ với giai đoạn trước.",
   "Lặp lại chỉ ở tên gọi không có nội dung được kế thừa."
  ],
  "a": 0
 },
 {
  "n": 154,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Một chu kỳ phát triển theo quy luật phủ định của phủ định được hiểu như thế nào?",
  "o": [
   "Có ít nhất hai lần phủ định, tùy quá trình có thể nhiều hơn.",
   "Luôn chỉ có đúng hai lần phủ định trong mọi quá trình cụ thể.",
   "Chỉ cần một lần phủ định là hoàn thành mọi chu kỳ phát triển.",
   "Không cần lần phủ định nào vì sự vật luôn giữ nguyên trạng."
  ],
  "a": 0
 },
 {
  "n": 155,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Theo quan điểm biện chứng, cái mới được xác định chủ yếu bằng tiêu chí nào?",
  "o": [
   "Phù hợp quy luật, thể hiện trình độ phát triển cao hơn.",
   "Xuất hiện muộn hơn, bất kể có phù hợp quy luật hay không.",
   "Có tên gọi khác, bất kể nội dung vẫn giữ nguyên như trước.",
   "Được nhiều người thích, bất kể có cơ sở hiện thực hay không."
  ],
  "a": 0
 },
 {
  "n": 156,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Một phương pháp học mới ban đầu gặp khó khăn nhưng có cơ sở khoa học và hiệu quả được kiểm chứng. Cách ứng xử phù hợp là gì?",
  "o": [
   "Tạo điều kiện phát triển, đồng thời kiểm nghiệm và hoàn thiện phương pháp.",
   "Loại bỏ ngay phương pháp chỉ vì khó khăn xuất hiện ở giai đoạn đầu.",
   "Giữ nguyên cách học cũ bất kể những hiệu quả mới đã được kiểm chứng.",
   "Chấp nhận mọi phương pháp mới mà không cần xét cơ sở và hiệu quả."
  ],
  "a": 0
 },
 {
  "n": 157,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Ý nghĩa phương pháp luận chung của quy luật phủ định của phủ định là gì?",
  "o": [
   "Ủng hộ cái mới hợp quy luật và kế thừa giá trị tích cực.",
   "Ủng hộ mọi cái xuất hiện sau và loại bỏ toàn bộ quá khứ.",
   "Giữ nguyên mọi yếu tố cũ và ngăn chặn mọi quá trình đổi mới.",
   "Coi phát triển luôn thẳng tắp và không thể có bước lùi tạm thời."
  ],
  "a": 0
 },
 {
  "n": 158,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Quan hệ giữa ba quy luật cơ bản của phép biện chứng duy vật được hiểu như thế nào?",
  "o": [
   "Bổ sung nhau, cùng làm rõ nguồn gốc, cách thức và khuynh hướng phát triển.",
   "Thay thế nhau, mỗi quy luật riêng đều giải thích đầy đủ mọi mặt phát triển.",
   "Tách rời nhau, mỗi quy luật chỉ có hiệu lực trong một lĩnh vực riêng biệt.",
   "Đối lập nhau, thừa nhận quy luật này phải phủ nhận hoàn toàn quy luật khác."
  ],
  "a": 0
 },
 {
  "n": 159,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Một tổ chức đổi mới quy trình bằng cách giữ những khâu hiệu quả, cải tiến chúng và bỏ những khâu lỗi thời. Cách làm này thể hiện điều gì?",
  "o": [
   "Kế thừa biện chứng trong quá trình đổi mới.",
   "Kế thừa nguyên xi mọi yếu tố của quá khứ.",
   "Phủ định sạch trơn mọi yếu tố của quá khứ.",
   "Duy trì bất biến toàn bộ quy trình hiện có."
  ],
  "a": 0
 },
 {
  "n": 160,
  "p": "Phần IV Các quy luật cơ bản của phép biện chứng duy vật",
  "q": "Khi giải quyết mâu thuẫn trong một nhóm học tập, yêu cầu phương pháp luận nào phù hợp?",
  "o": [
   "Xác định tính chất, nguyên nhân và điều kiện để giải quyết.",
   "Coi mọi bất đồng đều có tính đối kháng không thể điều hòa.",
   "Tránh phân tích vì mâu thuẫn chỉ do tên gọi chủ quan tạo ra.",
   "Dùng cùng một biện pháp bất kể nội dung và điều kiện cụ thể."
  ],
  "a": 0
 },
 {
  "n": 161,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Theo triết học Mác – Lênin, bản chất của nhận thức là gì?",
  "o": [
   "Phản ánh tích cực, sáng tạo hiện thực khách quan trên cơ sở thực tiễn.",
   "Sao chép thụ động, nguyên vẹn hiện thực khách quan không cần thực tiễn.",
   "Tạo ra toàn bộ thế giới khách quan chỉ bằng hoạt động tinh thần.",
   "Tiếp nhận tri thức có sẵn từ ý niệm tuyệt đối ngoài hiện thực."
  ],
  "a": 0
 },
 {
  "n": 162,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Nguồn gốc cuối cùng của nhận thức được xác định ở đâu?",
  "o": [
   "Thế giới khách quan tồn tại độc lập với ý thức.",
   "Thế giới tinh thần tồn tại độc lập với mọi vật chất.",
   "Ý muốn riêng của chủ thể không liên hệ hiện thực.",
   "Những khái niệm có sẵn trước mọi hoạt động thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 163,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Khi giải quyết mặt thứ hai của vấn đề cơ bản của triết học, học thuyết nào khẳng định về nguyên tắc con người có thể hiểu được bản chất của sự vật?",
  "o": [
   "Thuyết khả tri (Thuyết có thể biết).",
   "Thuyết bất khả tri (Thuyết không thể biết).",
   "Hoài nghi luận.",
   "Nhị nguyên luận."
  ],
  "a": 0
 },
 {
  "n": 164,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Theo quan điểm duy vật biện chứng, nhận thức phát triển theo hướng nào?",
  "o": [
   "Từ chưa biết đến biết, từ biết ít đến biết nhiều hơn.",
   "Từ biết đến không biết, phủ nhận mọi tri thức đã đạt được.",
   "Từ có sẵn đến bất biến, không cần bổ sung qua thực tiễn.",
   "Từ cảm giác đến ý muốn, không cần liên hệ thế giới khách quan."
  ],
  "a": 0
 },
 {
  "n": 165,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Thực tiễn là:",
  "o": [
   "Hoạt động vật chất của con người nhằm cải tạo tự nhiên và xã hội theo nhu cầu của con người ở mỗi giai đoạn lịch sử.",
   "Hoạt động của con người nhằm cải tạo tự nhiên và xã hội theo nhu cầu của con người ở mỗi giai đoạn lịch sử.",
   "Hoạt động vật chất của con người nhằm cải tạo thế giới",
   "Hoạt động vật chất."
  ],
  "a": 0
 },
 {
  "n": 166,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Đặc trưng nào phân biệt hoạt động thực tiễn với hoạt động tinh thần thuần túy?",
  "o": [
   "Sử dụng lực lượng vật chất để tác động và cải biến đối tượng.",
   "Sử dụng khái niệm để khái quát các thuộc tính chung của đối tượng.",
   "Sử dụng phán đoán để khẳng định những mối liên hệ của đối tượng.",
   "Sử dụng suy luận để rút ra kết luận mới về đặc điểm đối tượng."
  ],
  "a": 0
 },
 {
  "n": 167,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Ba hình thức cơ bản của thực tiễn là gì?",
  "o": [
   "Sản xuất vật chất, hoạt động chính trị – xã hội, thực nghiệm khoa học.",
   "Sản xuất vật chất, suy luận lý thuyết, tưởng tượng về các quan hệ xã hội.",
   "Quan sát cảm tính, suy luận lý thuyết, xây dựng khái niệm trong tư duy.",
   "Tư duy khái niệm, hoạt động tín ngưỡng, hình dung các phương án tương lai."
  ],
  "a": 0
 },
 {
  "n": 168,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Hình thức thực tiễn nào giữ vai trò cơ bản nhất?",
  "o": [
   "Hoạt động sản xuất vật chất.",
   "Hoạt động chính trị – xã hội.",
   "Hoạt động thực nghiệm khoa học.",
   "Hoạt động quan sát thiên văn."
  ],
  "a": 0
 },
 {
  "n": 169,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Một nhóm tiến hành thử nghiệm vật liệu trong điều kiện được kiểm soát để kiểm tra giả thuyết. Đây là hình thức nào?",
  "o": [
   "Hoạt động thực nghiệm khoa học.",
   "Hoạt động sản xuất vật chất.",
   "Hoạt động chính trị – xã hội.",
   "Hoạt động tư duy thuần túy."
  ],
  "a": 0
 },
 {
  "n": 170,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Tìm đáp án sai theo quan điểm của chủ nghĩa duy vật biện chứng về vai trò của thực tiễn đối với nhận thức:",
  "o": [
   "Nhận thức không cần có thực tiễn.",
   "Mục đích của nhận thức.",
   "Động lực của nhận thức.",
   "Nguồn gốc của nhận thức."
  ],
  "a": 0
 },
 {
  "n": 171,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Thực tiễn là cơ sở của nhận thức vì có vai trò nào?",
  "o": [
   "Cung cấp tài liệu và làm đối tượng bộc lộ những thuộc tính.",
   "Tạo ra mọi đối tượng vật chất chỉ bằng ý muốn của chủ thể.",
   "Thay thế toàn bộ hoạt động tư duy trong quá trình nhận thức.",
   "Bảo đảm mọi nhận thức cá nhân đều đúng trong tất cả trường hợp."
  ],
  "a": 0
 },
 {
  "n": 172,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Nhu cầu nâng cao năng suất thúc đẩy nghiên cứu công nghệ mới. Trường hợp này thể hiện vai trò nào của thực tiễn?",
  "o": [
   "Động lực thúc đẩy sự phát triển của nhận thức.",
   "Sản phẩm tinh thần do nhận thức tự tạo ra.",
   "Yếu tố ngăn cản sự phát triển của nhận thức.",
   "Điều kiện không liên quan đến quá trình nhận thức."
  ],
  "a": 0
 },
 {
  "n": 173,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Kết quả nghiên cứu được vận dụng để cải thiện sản xuất và đời sống. Điều này thể hiện vai trò nào của thực tiễn?",
  "o": [
   "Mục đích của hoạt động nhận thức.",
   "Sự phủ nhận mọi hoạt động nhận thức.",
   "Sự thay thế toàn bộ hoạt động nhận thức.",
   "Sản phẩm thuần túy của hoạt động nhận thức."
  ],
  "a": 0
 },
 {
  "n": 174,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Tiêu chuẩn khách quan để kiểm tra chân lý là gì?",
  "o": [
   "Thực tiễn của con người.",
   "Sự đồng thuận của số đông.",
   "Uy tín của người phát biểu.",
   "Tính thuận tiện của cách hiểu."
  ],
  "a": 0
 },
 {
  "n": 175,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Một giả thuyết được nhiều người đồng tình nhưng chưa qua kiểm nghiệm. Cách đánh giá nào phù hợp?",
  "o": [
   "Sự đồng tình chưa thay thế được yêu cầu kiểm nghiệm thực tiễn.",
   "Sự đồng tình đủ chứng minh giả thuyết đúng trong mọi điều kiện.",
   "Sự đồng tình khiến thực tiễn không còn vai trò kiểm tra chân lý.",
   "Sự đồng tình bảo đảm giả thuyết không cần bổ sung hoặc điều chỉnh."
  ],
  "a": 0
 },
 {
  "n": 176,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Thực tiễn là tiêu chuẩn chân lý có tính tương đối được hiểu như thế nào?",
  "o": [
   "Thực tiễn ở mỗi giai đoạn bị giới hạn bởi điều kiện lịch sử.",
   "Thực tiễn không thể kiểm tra bất kỳ tri thức nào của con người.",
   "Thực tiễn chỉ có ý nghĩa khi được số đông đồng ý thừa nhận.",
   "Thực tiễn luôn xác nhận đầy đủ mọi tri thức trong một lần thử."
  ],
  "a": 0
 },
 {
  "n": 177,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Giai đoạn mà con người sử dụng các giác quan để tác động trực tiếp vào các sự vật nhằm nắm bắt các sự vật ấy được gọi là:",
  "o": [
   "Nhận thức cảm tính",
   "Nhận thức thông thường",
   "Nhận thức lý tính",
   "Nhận thức gián tiếp"
  ],
  "a": 0
 },
 {
  "n": 178,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Ba hình thức của nhận thức cảm tính là gì?",
  "o": [
   "Cảm giác, tri giác và biểu tượng.",
   "Khái niệm, phán đoán và suy luận.",
   "Cảm giác, khái niệm và phán đoán.",
   "Tri giác, suy luận và khái niệm."
  ],
  "a": 0
 },
 {
  "n": 179,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Cảm giác phản ánh sự vật theo đặc điểm nào?",
  "o": [
   "Phản ánh trực tiếp một thuộc tính riêng lẻ của sự vật.",
   "Phản ánh gián tiếp các thuộc tính bản chất chung của sự vật.",
   "Phản ánh trực tiếp hình ảnh tương đối trọn vẹn của sự vật.",
   "Phản ánh gián tiếp kết luận rút ra từ các phán đoán tiền đề."
  ],
  "a": 0
 },
 {
  "n": 180,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Tri giác khác cảm giác ở đặc điểm nào?",
  "o": [
   "Đem lại hình ảnh trực tiếp tương đối trọn vẹn về sự vật.",
   "Đem lại hình ảnh gián tiếp về quy luật vận động của sự vật.",
   "Đem lại kết luận suy ra từ những phán đoán đã biết trước.",
   "Đem lại thuộc tính riêng lẻ không kết hợp các cảm giác khác."
  ],
  "a": 0
 },
 {
  "n": 181,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Biểu tượng là hình thức nhận thức có đặc điểm nào?",
  "o": [
   "Tái hiện hình ảnh cảm tính khi sự vật không trực tiếp tác động.",
   "Khái quát thuộc tính bản chất bằng các khái niệm trừu tượng chung.",
   "Liên kết các khái niệm để khẳng định một thuộc tính của sự vật.",
   "Liên kết các phán đoán để rút ra một kết luận chưa biết trước."
  ],
  "a": 0
 },
 {
  "n": 182,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Một sinh viên nhớ lại hình ảnh phòng thí nghiệm khi đang ở nhà. Đây là hình thức nào?",
  "o": [
   "Hình thức biểu tượng.",
   "Hình thức cảm giác.",
   "Hình thức phán đoán.",
   "Hình thức suy luận."
  ],
  "a": 0
 },
 {
  "n": 183,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Ba hình thức cơ bản của nhận thức lý tính là gì?",
  "o": [
   "Khái niệm, phán đoán và suy luận.",
   "Cảm giác, tri giác và biểu tượng.",
   "Khái niệm, cảm giác và tri giác.",
   "Phán đoán, biểu tượng và cảm giác."
  ],
  "a": 0
 },
 {
  "n": 184,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Khái niệm có chức năng nhận thức nào?",
  "o": [
   "Phản ánh khái quát một hoặc một số thuộc tính chung có tính bản chất.",
   "Phản ánh trực tiếp một thuộc tính riêng lẻ của sự vật qua giác quan.",
   "Phản ánh trực tiếp hình ảnh tương đối trọn vẹn bên ngoài của sự vật.",
   "Phản ánh hình ảnh cảm tính được tái hiện khi sự vật không trực tiếp tác động."
  ],
  "a": 0
 },
 {
  "n": 185,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Phán đoán có đặc điểm nào?",
  "o": [
   "Liên kết khái niệm để khẳng định hoặc phủ định thuộc tính, liên hệ.",
   "Liên kết cảm giác để tạo hình ảnh trực tiếp trọn vẹn về sự vật.",
   "Tái hiện hình ảnh cảm tính khi sự vật không trực tiếp tác động.",
   "Khái quát thuộc tính bản chất của sự vật bằng một khái niệm riêng."
  ],
  "a": 0
 },
 {
  "n": 186,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Suy luận có đặc điểm nào?",
  "o": [
   "Rút kết luận mới từ những phán đoán tiền đề theo quy tắc.",
   "Nhớ lại hình ảnh cảm tính từ những trải nghiệm đã có trước.",
   "Tiếp nhận thuộc tính riêng lẻ do sự vật tác động vào giác quan.",
   "Ghép các cảm giác để hình thành hình ảnh trực tiếp về sự vật."
  ],
  "a": 0
 },
 {
  "n": 187,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Quy nạp được hiểu là cách suy luận theo hướng nào?",
  "o": [
   "Từ tri thức về đối tượng riêng đến tri thức chung.",
   "Từ tri thức chung đến tri thức về đối tượng riêng.",
   "Từ hình ảnh cảm tính đến cảm giác riêng lẻ khác.",
   "Từ ý muốn cá nhân đến tồn tại của sự vật."
  ],
  "a": 0
 },
 {
  "n": 188,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Diễn dịch được hiểu là cách suy luận theo hướng nào?",
  "o": [
   "Từ tri thức chung đến tri thức về đối tượng riêng.",
   "Từ tri thức về đối tượng riêng đến tri thức chung.",
   "Từ cảm giác riêng lẻ đến hình ảnh cảm tính trọn vẹn.",
   "Từ hình ảnh cảm tính đến ý muốn riêng của cá nhân."
  ],
  "a": 0
 },
 {
  "n": 189,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Quan hệ giữa nhận thức cảm tính và nhận thức lý tính được hiểu như thế nào?",
  "o": [
   "Khác nhau nhưng thống nhất, bổ sung nhau trong quá trình nhận thức.",
   "Tách rời tuyệt đối, không có ảnh hưởng trong quá trình nhận thức.",
   "Đồng nhất hoàn toàn, không có khác biệt trong hình thức phản ánh sự vật.",
   "Loại trừ hoàn toàn, sử dụng giai đoạn này phải bỏ giai đoạn kia."
  ],
  "a": 0
 },
 {
  "n": 190,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Con đường biện chứng của nhận thức chân lý được khái quát theo trình tự nào?",
  "o": [
   "Từ trực quan sinh động đến tư duy trừu tượng, rồi đến thực tiễn.",
   "Từ tư duy trừu tượng đến trực quan sinh động, rồi tách khỏi thực tiễn.",
   "Từ ý niệm tuyệt đối đến cảm giác riêng lẻ, rồi tạo ra vật chất.",
   "Từ thực tiễn đến tưởng tượng tùy ý, rồi phủ nhận mọi tri thức."
  ],
  "a": 0
 },
 {
  "n": 191,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Nhận thức kinh nghiệm được hình thành chủ yếu trên cơ sở nào?",
  "o": [
   "Quan sát trực tiếp các sự vật hoặc tiến hành các thực nghiệm.",
   "Suy luận thuần túy tách khỏi mọi quan sát và mọi thực nghiệm.",
   "Niềm tin có sẵn không cần bất kỳ tài liệu thực tế nào.",
   "Ý niệm tuyệt đối có trước toàn bộ thế giới vật chất khách quan."
  ],
  "a": 0
 },
 {
  "n": 192,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Nhận thức khoa học có đặc điểm nào?",
  "o": [
   "Chủ động, tự giác tìm những mối liên hệ bản chất và quy luật.",
   "Chỉ phản ánh tự phát những biểu hiện riêng lẻ trong sinh hoạt hằng ngày.",
   "Chỉ dựa vào niềm tin có sẵn mà không cần căn cứ thực tế.",
   "Chỉ ghi nhận cảm giác riêng mà không khái quát liên hệ của đối tượng."
  ],
  "a": 0
 },
 {
  "n": 193,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Theo triết học Mác – Lênin, chân lý là gì?",
  "o": [
   "Tri thức phù hợp hiện thực khách quan và được thực tiễn kiểm nghiệm.",
   "Tri thức được nhiều người đồng ý mà không cần kiểm nghiệm thực tiễn.",
   "Tri thức phù hợp lợi ích cá nhân bất kể quan hệ với hiện thực.",
   "Tri thức do người có uy tín phát biểu bất kể căn cứ thực tế."
  ],
  "a": 0
 },
 {
  "n": 194,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Tính khách quan của chân lý được hiểu như thế nào?",
  "o": [
   "Nội dung chân lý phù hợp khách thể, không phụ thuộc ý muốn chủ thể.",
   "Nội dung chân lý phụ thuộc ý muốn, không cần phù hợp khách thể nhận thức.",
   "Nội dung chân lý thay đổi tùy thích, không có cơ sở trong hiện thực.",
   "Nội dung chân lý do số đông quyết định, không cần kiểm nghiệm thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 195,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Chân lý tương đối được hiểu như thế nào?",
  "o": [
   "Tri thức đúng nhưng chưa đầy đủ, bị giới hạn bởi điều kiện lịch sử.",
   "Tri thức sai nhưng được số đông chấp nhận trong một giai đoạn lịch sử.",
   "Tri thức đúng hoàn toàn về mọi mặt, không cần được bổ sung tiếp tục.",
   "Tri thức tùy ý của cá nhân, không có cơ sở trong hiện thực khách quan."
  ],
  "a": 0
 },
 {
  "n": 196,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Quan hệ giữa chân lý tương đối và chân lý tuyệt đối được hiểu như thế nào?",
  "o": [
   "Chân lý tuyệt đối được nhận thức thông qua quá trình tích lũy các chân lý tương đối.",
   "Chân lý tuyệt đối loại trừ toàn bộ nội dung đúng đắn của mọi chân lý tương đối.",
   "Chân lý tương đối không chứa bất kỳ nội dung phù hợp nào với thế giới khách quan.",
   "Chân lý tương đối chỉ là sai lầm nên không góp phần vào quá trình nhận thức chân lý."
  ],
  "a": 0
 },
 {
  "n": 197,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Tính cụ thể của chân lý đòi hỏi yêu cầu nào?",
  "o": [
   "Xem xét tri thức trong những điều kiện không gian, thời gian xác định.",
   "Áp dụng mọi kết luận giống nhau bất kể điều kiện không gian, thời gian.",
   "Coi mọi tri thức đúng đều có hiệu lực tuyệt đối trong mọi hoàn cảnh.",
   "Đánh giá chân lý chỉ bằng ý muốn mà không xét điều kiện khách quan."
  ],
  "a": 0
 },
 {
  "n": 198,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Bệnh kinh nghiệm chủ nghĩa biểu hiện ở cách làm nào?",
  "o": [
   "Tuyệt đối hóa kinh nghiệm, coi nhẹ hoặc phủ nhận vai trò lý luận.",
   "Tuyệt đối hóa lý luận, coi nhẹ hoặc phủ nhận điều kiện thực tiễn.",
   "Kết hợp kinh nghiệm với lý luận và kiểm nghiệm bằng hoạt động thực tiễn.",
   "Tổng kết kinh nghiệm để bổ sung lý luận trong những điều kiện mới."
  ],
  "a": 0
 },
 {
  "n": 199,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Một cán bộ quản lý cho rằng chỉ cần học thuộc lòng các nguyên lý triết học Mác - Lênin là có thể tự động giải quyết mọi vấn đề phức tạp tại địa phương mà không cần khảo sát thực tiễn. Theo phương pháp luận mácxít, cán bộ này đã mắc phải sai lầm gì?",
  "o": [
   "Tuyệt đối hóa vai trò của triết học, sa vào chủ nghĩa giáo điều khi áp dụng máy móc các nguyên lý chung mà không tính đến “kinh nghiệm cụ thể của lịch sử”.,",
   "Phủ nhận hoàn toàn vai trò của lý luận triết học, sa vào chủ nghĩa kinh nghiệm thuần túy, mù quáng.",
   "Rơi vào chủ nghĩa hoài nghi, không tin tưởng vào sự tồn tại của các quy luật khách quan trong xã hội.",
   "Sa vào chủ nghĩa chiết trung, lắp ghép vô nguyên tắc các định lý khoa học tự nhiên vào quản lý xã hội."
  ],
  "a": 0
 },
 {
  "n": 200,
  "p": "Phần V Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
  "q": "Nguyên tắc thống nhất giữa lý luận và thực tiễn đòi hỏi điều gì?",
  "o": [
   "Vận dụng lý luận và tổng kết thực tiễn để bổ sung, phát triển lý luận.",
   "Chỉ học thuộc lý luận mà không cần xem xét các điều kiện thực tiễn.",
   "Chỉ dựa vào kinh nghiệm riêng mà không cần khái quát thành lý luận.",
   "Chỉ giữ nguyên kết luận cũ mà không cần kiểm nghiệm qua thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 201,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Ý thức hình thành trên cơ sở kết hợp những điều kiện nào?",
  "o": [
   "Nguồn gốc tự nhiên gắn với nguồn gốc xã hội của ý thức.",
   "Nguồn gốc tự nhiên tách khỏi mọi hoạt động xã hội của con người.",
   "Nguồn gốc xã hội tách khỏi bộ óc và tác động của thế giới.",
   "Nguồn gốc tinh thần có trước mọi điều kiện tự nhiên và xã hội."
  ],
  "a": 0
 },
 {
  "n": 202,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Đặc điểm của phản ánh vật lý và phản ánh hóa học so với phản ánh sinh học là gì?",
  "o": [
   "Mang tính thụ động, chưa có sự lựa chọn và định hướng thích nghi.",
   "Mang tính tự giác, đã có khả năng khái quát quy luật khách quan.",
   "Mang tính xã hội, đã có khả năng sử dụng ngôn ngữ để tư duy.",
   "Mang tính sáng tạo, đã có khả năng đề ra mục tiêu cải tạo thế giới."
  ],
  "a": 0
 },
 {
  "n": 203,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao không thể đồng nhất tâm lý động vật với ý thức của con người?",
  "o": [
   "Tâm lý động vật chịu chi phối bởi nhu cầu bản năng và quy luật sinh học.",
   "Tâm lý động vật không có bất kỳ liên hệ nào với tác động của môi trường.",
   "Tâm lý động vật hình thành trực tiếp từ lao động xã hội và ngôn ngữ của người.",
   "Tâm lý động vật có đầy đủ bản chất xã hội giống như ý thức của con người."
  ],
  "a": 0
 },
 {
  "n": 204,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tính xã hội của ý thức thể hiện ở nội dung nào?",
  "o": [
   "Bắt nguồn từ thực tiễn xã hội và phản ánh những quan hệ xã hội.",
   "Chỉ bắt nguồn từ cấu tạo bộ óc mà không liên hệ đời sống xã hội.",
   "Chỉ phản ánh nhu cầu sinh học mà không liên hệ hoạt động của con người.",
   "Tồn tại độc lập với lao động, ngôn ngữ và các quan hệ của con người."
  ],
  "a": 0
 },
 {
  "n": 205,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Nhóm yếu tố nào được nêu trong kết cấu của ý thức?",
  "o": [
   "Tình cảm, tri thức, tiềm thức và vô thức.",
   "Cảm giác, tri giác, khái niệm và suy luận.",
   "Nguyên nhân, kết quả, nội dung và hình thức.",
   "Vật chất, vận động, không gian và thời gian."
  ],
  "a": 0
 },
 {
  "n": 206,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Sự trao đổi thông tin giữa chủ thể và đối tượng trong quá trình ý thức có đặc điểm nào?",
  "o": [
   "Mang tính hai chiều, có sự chọn lọc và định hướng.",
   "Mang tính một chiều, không có sự chọn lọc và định hướng.",
   "Mang tính biệt lập, không cần đối tượng và điều kiện khách quan.",
   "Mang tính tùy ý, không cần tiếp nhận thông tin từ đối tượng."
  ],
  "a": 0
 },
 {
  "n": 207,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Việc hình thành mô hình của đối tượng trong tư duy thể hiện quá trình nào?",
  "o": [
   "Chuyển thông tin về đối tượng thành hình ảnh tinh thần của đối tượng.",
   "Chuyển ý muốn tùy ý thành sự vật vật chất không cần hoạt động.",
   "Chuyển toàn bộ sự vật bên ngoài vào bộ óc theo nghĩa vật lý.",
   "Chuyển đối tượng thành ý niệm độc lập ngoài mọi cơ sở vật chất."
  ],
  "a": 0
 },
 {
  "n": 208,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Trong quá trình hiện thực hóa một ý tưởng, yêu cầu nào phù hợp?",
  "o": [
   "Lựa chọn phương pháp, phương tiện và khai thác điều kiện vật chất hiện có.",
   "Chỉ hoàn thiện ý tưởng mà không cần phương tiện và điều kiện vật chất.",
   "Chỉ tăng quyết tâm mà không cần lựa chọn phương pháp thực hiện phù hợp.",
   "Chỉ khẳng định mục tiêu mà không cần tổ chức bất kỳ hoạt động nào."
  ],
  "a": 0
 },
 {
  "n": 209,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tính độc lập tương đối của ý thức so với vật chất được hiểu như thế nào?",
  "o": [
   "Ý thức có thể biến đổi không hoàn toàn đồng thời với điều kiện vật chất.",
   "Ý thức có thể tồn tại tách rời và không chịu sự quyết định của vật chất.",
   "Ý thức có thể tự sinh ra vật chất mà không cần hoạt động thực tiễn.",
   "Ý thức có thể thay thế mọi quy luật khách quan bằng ý muốn chủ quan."
  ],
  "a": 0
 },
 {
  "n": 210,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một nhận định sai về thị trường dẫn đến lựa chọn sản xuất không phù hợp. Trường hợp này minh họa điều gì?",
  "o": [
   "Ý thức phản ánh sai có thể tác động tiêu cực thông qua hoạt động thực tiễn.",
   "Ý thức phản ánh sai có thể tự tiêu diệt vật chất mà không cần hành động.",
   "Ý thức phản ánh sai chứng tỏ vật chất không quyết định nội dung của ý thức.",
   "Ý thức phản ánh sai chứng tỏ mọi hoạt động đều không chịu điều kiện khách quan."
  ],
  "a": 0
 },
 {
  "n": 211,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Phát huy nhân tố chủ quan trong hoạt động thực tiễn đòi hỏi kết hợp điều gì?",
  "o": [
   "Nhiệt tình và ý chí với tri thức khoa học, điều kiện khách quan.",
   "Nhiệt tình và ý chí với việc phủ nhận hoàn toàn điều kiện khách quan.",
   "Tri thức khoa học với thái độ thụ động, chờ đợi hoàn cảnh tự biến đổi.",
   "Điều kiện khách quan với việc phủ nhận hoàn toàn vai trò của con người."
  ],
  "a": 0
 },
 {
  "n": 212,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Để giữ thái độ khách quan khi đánh giá một vấn đề liên quan lợi ích, cần làm gì?",
  "o": [
   "Phân tích sự thật, không để lợi ích riêng làm sai lệch nhận định.",
   "Chọn thông tin có lợi riêng, bỏ qua dữ kiện trái với mong muốn.",
   "Coi lợi ích riêng là thước đo duy nhất của mọi nhận định đúng.",
   "Thay thế căn cứ thực tế bằng sự tán thành của những người cùng lợi ích."
  ],
  "a": 0
 },
 {
  "n": 213,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Luận điểm ngôn ngữ là vỏ vật chất của tư duy nhấn mạnh điều gì?",
  "o": [
   "Tư duy được biểu đạt và thực hiện thông qua hệ thống ngôn ngữ.",
   "Tư duy đồng nhất hoàn toàn với âm thanh, không có nội dung tinh thần.",
   "Tư duy được sinh ra từ ngôn ngữ mà không cần thế giới khách quan.",
   "Tư duy tồn tại ngoài bộ óc và không liên hệ với hoạt động xã hội."
  ],
  "a": 0
 },
 {
  "n": 214,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Phản ánh sinh học có đặc điểm nổi bật nào so với phản ánh vật lý, hóa học?",
  "o": [
   "Có sự lựa chọn và định hướng thích nghi với tác động của môi trường.",
   "Có khả năng khái quát quy luật và lập kế hoạch cải tạo toàn bộ xã hội.",
   "Có tính tự giác cao và được tổ chức thông qua lao động cùng ngôn ngữ.",
   "Có đầy đủ bản chất xã hội và khả năng sáng tạo giống ý thức người."
  ],
  "a": 0
 },
 {
  "n": 215,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một người thừa nhận vật chất quyết định ý thức nhưng phủ nhận mọi tác động trở lại của ý thức. Hạn chế của quan điểm này là gì?",
  "o": [
   "Không thấy tính năng động và sự tác động trở lại của ý thức.",
   "Không thấy vật chất tồn tại khách quan, độc lập với ý thức của người.",
   "Không thấy thế giới vật chất có trước sự xuất hiện của ý thức người.",
   "Không thấy nội dung ý thức có nguồn gốc từ hiện thực khách quan."
  ],
  "a": 0
 },
 {
  "n": 216,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vai trò phương pháp luận của phép biện chứng duy vật được thể hiện như thế nào?",
  "o": [
   "Định hướng các nguyên tắc chung cho hoạt động nhận thức và thực tiễn.",
   "Cung cấp sẵn mọi công thức riêng cho tất cả các khoa học chuyên ngành.",
   "Thay thế hoàn toàn việc khảo sát đối tượng trong từng điều kiện thực tế.",
   "Bảo đảm mọi kết luận cá nhân đều đúng mà không cần kiểm nghiệm."
  ],
  "a": 0
 },
 {
  "n": 217,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Hệ thống nội dung cơ bản của phép biện chứng duy vật gồm những bộ phận nào?",
  "o": [
   "Hai nguyên lý, sáu cặp phạm trù và ba quy luật cơ bản.",
   "Ba nguyên lý, sáu cặp phạm trù và hai quy luật cơ bản.",
   "Hai nguyên lý, ba cặp phạm trù và sáu quy luật cơ bản.",
   "Sáu nguyên lý, hai cặp phạm trù và ba quy luật cơ bản."
  ],
  "a": 0
 },
 {
  "n": 218,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao biện chứng chủ quan không hoàn toàn trùng khít với biện chứng khách quan?",
  "o": [
   "Tư duy phản ánh hiện thực thông qua hoạt động có mục đích và sáng tạo.",
   "Tư duy tồn tại ngoài mọi cơ sở vật chất và không phản ánh hiện thực.",
   "Tư duy tự tạo ra mọi quy luật khách quan theo ý muốn của cá nhân.",
   "Tư duy không chịu bất kỳ sự quy định nào từ đối tượng được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 219,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Khi khảo sát một đối tượng, vì sao cần xét cả mối liên hệ trực tiếp và gián tiếp?",
  "o": [
   "Mối liên hệ gián tiếp cũng có thể ảnh hưởng đến sự tồn tại của đối tượng.",
   "Mối liên hệ gián tiếp luôn thay thế toàn bộ những mối liên hệ trực tiếp.",
   "Mối liên hệ trực tiếp không có bất kỳ ý nghĩa nào đối với sự vật.",
   "Mối liên hệ trực tiếp chỉ tồn tại trong tư duy của người khảo sát đối tượng."
  ],
  "a": 0
 },
 {
  "n": 220,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Việc phân loại mối liên hệ chủ yếu, thứ yếu, bản chất, không bản chất có đặc điểm nào?",
  "o": [
   "Mang tính tương đối, cần xét trong điều kiện và quan hệ cụ thể.",
   "Mang tính tuyệt đối, giữ nguyên trong mọi điều kiện và quan hệ khác nhau.",
   "Mang tính tùy ý, hoàn toàn không cần căn cứ vào đặc điểm của đối tượng.",
   "Mang tính hình thức, không có ý nghĩa đối với hoạt động nhận thức thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 221,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một người liệt kê nhiều quan điểm đối lập rồi ghép chúng ngang nhau, không có căn cứ phân biệt vai trò. Cách làm này biểu hiện điều gì?",
  "o": [
   "Chiết trung do kết hợp các quan điểm một cách vô nguyên tắc.",
   "Toàn diện do xác định đúng bản chất và trọng tâm của vấn đề.",
   "Biện chứng do phân tích đúng sự tác động giữa các mặt đối lập.",
   "Khách quan do căn cứ đúng các thuộc tính vốn có của đối tượng."
  ],
  "a": 0
 },
 {
  "n": 222,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một báo cáo dùng thành tích phụ để che khuất thất bại ở mục tiêu chính. Sai lầm phương pháp luận nổi bật là gì?",
  "o": [
   "Ngụy biện do đánh tráo vai trò của mối liên hệ cơ bản.",
   "Toàn diện do xác định đúng trọng tâm của đối tượng được đánh giá.",
   "Lịch sử do xem xét đầy đủ quá trình phát sinh của đối tượng.",
   "Phát triển do nhận diện đúng xu hướng tiến bộ của đối tượng."
  ],
  "a": 0
 },
 {
  "n": 223,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tính đa dạng của sự phát triển thể hiện ở nội dung nào?",
  "o": [
   "Mỗi đối tượng có quá trình phát triển khác nhau tùy điều kiện cụ thể.",
   "Mọi đối tượng đều phát triển giống nhau về tốc độ và hình thức biểu hiện.",
   "Mọi đối tượng chỉ phát triển bằng tăng số lượng mà không đổi về chất.",
   "Mỗi đối tượng phát triển tùy ý không chịu những quy luật khách quan nào."
  ],
  "a": 0
 },
 {
  "n": 224,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vận dụng nguyên tắc toàn diện trong hoạt động thực tiễn đòi hỏi điều gì?",
  "o": [
   "Phối hợp các biện pháp, đồng thời tập trung vào những khâu trọng yếu.",
   "Dùng mọi biện pháp ngang nhau, không cần phân biệt những khâu trọng yếu.",
   "Chỉ tác động một mặt riêng, không cần xét ảnh hưởng tới những mặt khác.",
   "Chỉ chọn biện pháp quen thuộc, không cần xét quan hệ của đối tượng."
  ],
  "a": 0
 },
 {
  "n": 225,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Theo nguyên tắc phát triển, vì sao cần lựa chọn phương pháp phù hợp từng giai đoạn?",
  "o": [
   "Mỗi giai đoạn có đặc điểm và điều kiện tác động khác nhau.",
   "Mọi giai đoạn đều giống nhau về đặc điểm và điều kiện tồn tại.",
   "Mỗi giai đoạn đều không có liên hệ với những giai đoạn trước đó.",
   "Mọi giai đoạn chỉ khác tên gọi, không có biến đổi nội dung."
  ],
  "a": 0
 },
 {
  "n": 226,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Các phạm trù của phép biện chứng duy vật được hình thành trên cơ sở nào?",
  "o": [
   "Hoạt động nhận thức và thực tiễn cải tạo tự nhiên, xã hội của con người.",
   "Hoạt động tinh thần độc lập tuyệt đối với tự nhiên và xã hội của con người.",
   "Những ý niệm bẩm sinh có sẵn trước mọi hoạt động nhận thức của con người.",
   "Những quy ước tùy ý không có liên hệ với thế giới khách quan được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 227,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao hệ thống phạm trù của phép biện chứng duy vật cần được bổ sung và phát triển?",
  "o": [
   "Để phản ánh sâu sắc hơn hiện thực cùng sự phát triển của khoa học.",
   "Để thay thế hoàn toàn hiện thực bằng những quy ước tùy ý của cá nhân.",
   "Để bảo đảm mọi phạm trù cũ đều bị xóa bỏ trong mỗi thời kỳ.",
   "Để tách nhận thức khỏi hoạt động thực tiễn và thế giới được phản ánh."
  ],
  "a": 0
 },
 {
  "n": 228,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Những tính chất cơ bản của mối liên hệ nhân quả là gì?",
  "o": [
   "Tính khách quan, tính phổ biến và tính tất yếu.",
   "Tính chủ quan, tính phổ biến và tính bất biến.",
   "Tính khách quan, tính biệt lập và tính ngẫu nhiên.",
   "Tính chủ quan, tính biệt lập và tính tùy tiện."
  ],
  "a": 0
 },
 {
  "n": 229,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Cùng một tác động nhưng trong những điều kiện khác nhau có thể cho kết quả khác nhau. Điều này cho thấy điều gì?",
  "o": [
   "Kết quả phụ thuộc cả nguyên nhân và điều kiện tác động cụ thể.",
   "Kết quả hoàn toàn không có liên hệ với nguyên nhân đã tác động.",
   "Kết quả chỉ do ý muốn chủ quan của người quan sát quyết định.",
   "Kết quả luôn giống nhau bất kể những điều kiện tác động đã thay đổi."
  ],
  "a": 0
 },
 {
  "n": 230,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Việc cải thiện phương pháp học nâng cao kết quả, rồi kết quả ấy thúc đẩy tiếp tục đổi mới phương pháp minh họa điều gì?",
  "o": [
   "Kết quả có thể tác động trở lại và tham gia những quan hệ nhân quả mới.",
   "Kết quả luôn tồn tại biệt lập và không có bất kỳ tác động trở lại nào.",
   "Nguyên nhân không có trước kết quả trong chính quan hệ nhân quả đang được xét.",
   "Nguyên nhân và kết quả chỉ là tên gọi không có cơ sở từ hoạt động thực tế."
  ],
  "a": 0
 },
 {
  "n": 231,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Sự phân biệt tất nhiên và ngẫu nhiên có tính tương đối được hiểu như thế nào?",
  "o": [
   "Chúng có thể chuyển hóa cho nhau trong những điều kiện và quan hệ nhất định.",
   "Chúng chỉ khác nhau trong tên gọi mà không có bất kỳ sự khác biệt nào.",
   "Chúng luôn tách rời tuyệt đối và không có khả năng chuyển hóa cho nhau.",
   "Chúng đều do mong muốn cá nhân tạo ra, không tồn tại trong thế giới khách quan."
  ],
  "a": 0
 },
 {
  "n": 232,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Hình thức của sự vật phải được hiểu ở những phương diện nào?",
  "o": [
   "Cả phương thức biểu hiện bên ngoài và cấu trúc liên hệ bên trong.",
   "Chỉ phương thức biểu hiện bên ngoài, không bao gồm cấu trúc bên trong.",
   "Chỉ cấu trúc liên hệ bên trong, không bao gồm phương thức biểu hiện bên ngoài.",
   "Chỉ cách gọi tên của chủ thể, không liên quan đến phương thức tồn tại."
  ],
  "a": 0
 },
 {
  "n": 233,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một mô hình tổ chức cũ đang kìm hãm nội dung hoạt động đã phát triển. Cách xử lý phù hợp là gì?",
  "o": [
   "Đổi mới hình thức tổ chức dựa trên yêu cầu của nội dung hiện có.",
   "Giữ nguyên hình thức tổ chức bất kể yêu cầu của nội dung đã thay đổi.",
   "Thay hình thức tùy ý mà không cần phân tích nội dung của hoạt động.",
   "Loại bỏ nội dung mới để bảo toàn mọi yếu tố của hình thức cũ."
  ],
  "a": 0
 },
 {
  "n": 234,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Quan hệ giữa bản chất và cái chung được hiểu như thế nào?",
  "o": [
   "Bản chất phản ánh cái chung tất yếu, không phải mọi cái chung đều là bản chất.",
   "Bản chất đồng nhất mọi cái chung, bất kể vai trò của thuộc tính được lặp lại.",
   "Bản chất chỉ là cái đơn nhất, không có liên hệ với các thuộc tính chung.",
   "Bản chất tồn tại ngoài sự vật, còn cái chung chỉ là tên gọi của chủ thể."
  ],
  "a": 0
 },
 {
  "n": 235,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Khi xác định một khả năng phát triển, vì sao cần phát huy nhân tố chủ quan?",
  "o": [
   "Để chủ động tạo những điều kiện cần thiết cho khả năng thành hiện thực.",
   "Để ý muốn cá nhân thay thế tất cả điều kiện cần thiết của sự chuyển hóa.",
   "Để mọi khả năng tự biến thành hiện thực mà không cần bất kỳ hành động nào.",
   "Để loại bỏ hoàn toàn vai trò của những quy luật khách quan trong sự chuyển hóa."
  ],
  "a": 0
 },
 {
  "n": 236,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Khi lựa chọn khả năng phát triển để tổ chức thực hiện, cần ưu tiên điều gì?",
  "o": [
   "Khả năng gần, tất nhiên và có những điều kiện chuyển hóa phù hợp.",
   "Khả năng xa, ngẫu nhiên và chưa có những điều kiện chuyển hóa phù hợp.",
   "Khả năng chỉ được tưởng tượng mà không có bất kỳ cơ sở thực tế.",
   "Khả năng được mong muốn mà không cần xem xét điều kiện khách quan."
  ],
  "a": 0
 },
 {
  "n": 237,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao một sự vật có thể có nhiều chất?",
  "o": [
   "Sự vật có nhiều mặt, quan hệ và giai đoạn tồn tại khác nhau.",
   "Sự vật không có bất kỳ thuộc tính ổn định nào trong quá trình tồn tại.",
   "Chất của sự vật chỉ là tên gọi tùy ý do từng cá nhân đặt ra.",
   "Chất của sự vật tồn tại hoàn toàn bên ngoài các mặt và thuộc tính."
  ],
  "a": 0
 },
 {
  "n": 238,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Lượng trong những hiện tượng xã hội và tư duy được nhận thức như thế nào?",
  "o": [
   "Có trường hợp cần trừu tượng hóa, không thể đo bằng số liệu trực tiếp.",
   "Luôn đo chính xác bằng số liệu, không cần sử dụng năng lực trừu tượng hóa.",
   "Không tồn tại khách quan, chỉ là ấn tượng riêng của người đang nhận thức.",
   "Luôn đồng nhất với chất, không thể phân biệt trong bất kỳ quan hệ nào."
  ],
  "a": 0
 },
 {
  "n": 239,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Bước nhảy cục bộ được xác định bởi đặc điểm nào?",
  "o": [
   "Chỉ làm thay đổi chất của một số mặt, bộ phận của sự vật.",
   "Luôn làm thay đổi chất của tất cả các mặt, bộ phận của sự vật.",
   "Chỉ làm tăng lượng trong độ cũ mà không thay đổi chất của sự vật.",
   "Chỉ làm thay đổi tên gọi mà giữ nguyên mọi thuộc tính của sự vật."
  ],
  "a": 0
 },
 {
  "n": 240,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Bước nhảy tức thời được xác định chủ yếu theo tiêu chí nào?",
  "o": [
   "Sự chuyển hóa về chất diễn ra trong khoảng thời gian tương đối ngắn.",
   "Sự chuyển hóa về chất diễn ra bằng loại bỏ dần những yếu tố cũ.",
   "Sự biến đổi về lượng diễn ra liên tục mà chưa làm thay đổi chất.",
   "Sự ổn định về chất được duy trì bất kể lượng vượt mọi giới hạn."
  ],
  "a": 0
 },
 {
  "n": 241,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Mâu thuẫn không cơ bản có đặc điểm nào?",
  "o": [
   "Chi phối một phương diện và chịu sự quy định của mâu thuẫn cơ bản.",
   "Quy định toàn bộ bản chất và tồn tại suốt vòng đời của sự vật.",
   "Nổi lên hàng đầu và chi phối mọi mâu thuẫn khác trong từng giai đoạn.",
   "Chỉ tồn tại bên ngoài và không tác động đến vận động của sự vật."
  ],
  "a": 0
 },
 {
  "n": 242,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Mâu thuẫn thứ yếu được xác định trong quan hệ với mâu thuẫn chủ yếu như thế nào?",
  "o": [
   "Không giữ vai trò quyết định ở giai đoạn xét nhưng vẫn có ảnh hưởng.",
   "Luôn giữ vai trò quyết định ở mọi giai đoạn tồn tại của sự vật.",
   "Hoàn toàn không có tác động nào đến quá trình vận động của sự vật.",
   "Chỉ do cảm giác chủ quan tạo ra, không có tồn tại khách quan thực tế."
  ],
  "a": 0
 },
 {
  "n": 243,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Mâu thuẫn bên ngoài ảnh hưởng đến sự phát triển của sự vật bằng cách nào?",
  "o": [
   "Thông qua sự tác động và mâu thuẫn bên trong của sự vật.",
   "Thay thế hoàn toàn vai trò của mọi mâu thuẫn bên trong sự vật.",
   "Tồn tại biệt lập mà không có tác động qua lại với sự vật.",
   "Trực tiếp quyết định mọi biến đổi mà không cần điều kiện bên trong."
  ],
  "a": 0
 },
 {
  "n": 244,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Mâu thuẫn đối kháng có đặc điểm nào?",
  "o": [
   "Lợi ích cơ bản của các lực lượng xã hội đối lập, không thể điều hòa.",
   "Lợi ích cơ bản của các lực lượng xã hội thống nhất, chỉ khác biệt cục bộ.",
   "Mọi quan điểm của các cá nhân đều khác nhau trong một cuộc tranh luận bất kỳ.",
   "Mọi nhu cầu của các cá nhân đều giống nhau trong toàn bộ đời sống xã hội."
  ],
  "a": 0
 },
 {
  "n": 245,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Mâu thuẫn không đối kháng có đặc điểm nào?",
  "o": [
   "Lợi ích cơ bản không đối lập, còn khác biệt ở những phương diện nhất định.",
   "Lợi ích cơ bản đối lập hoàn toàn, không có khả năng điều hòa giữa các bên.",
   "Mọi khác biệt đều bị xóa bỏ, các bên không còn bất kỳ mâu thuẫn nào.",
   "Mọi xung đột đều do tên gọi, không có cơ sở từ các quan hệ thực tế."
  ],
  "a": 0
 },
 {
  "n": 246,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Giải quyết mâu thuẫn biện chứng được hiểu như thế nào?",
  "o": [
   "Làm các mặt đối lập chuyển hóa, tạo sự thay đổi của chỉnh thể.",
   "Giữ nguyên các mặt đối lập, loại bỏ mọi khả năng thay đổi chỉnh thể.",
   "Phủ nhận sự tồn tại mâu thuẫn, không xem xét điều kiện của chỉnh thể.",
   "Chỉ đổi tên các mặt đối lập, không tác động đến trạng thái chỉnh thể."
  ],
  "a": 0
 },
 {
  "n": 247,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Điều gì phân biệt phủ định biện chứng với sự xóa bỏ không tạo tiền đề phát triển?",
  "o": [
   "Phủ định biện chứng có kế thừa và tạo điều kiện cho cái mới.",
   "Phủ định biện chứng xóa sạch mọi yếu tố, không có bất kỳ kế thừa.",
   "Phủ định biện chứng giữ nguyên mọi yếu tố, không có bất kỳ đổi mới.",
   "Phủ định biện chứng tách rời hoàn toàn khỏi những mâu thuẫn của sự vật."
  ],
  "a": 0
 },
 {
  "n": 248,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Kế thừa siêu hình khác kế thừa biện chứng ở đặc điểm nào?",
  "o": [
   "Giữ nguyên cả yếu tố đã lạc hậu, không cải tạo cho phù hợp cái mới.",
   "Chọn lọc những yếu tố còn phù hợp, cải tạo chúng trong những điều kiện mới.",
   "Loại bỏ những yếu tố cản trở, giữ và phát triển những yếu tố tích cực.",
   "Kết hợp đổi mới với kế thừa, tạo sự liên hệ giữa các giai đoạn phát triển."
  ],
  "a": 0
 },
 {
  "n": 249,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Sự tương đồng giữa các mặt đối lập trong một mâu thuẫn được hiểu như thế nào?",
  "o": [
   "Có những yếu tố giống nhau nhưng vẫn bao hàm sự khác biệt, đối lập.",
   "Có mọi yếu tố giống nhau nên không còn bất kỳ sự khác biệt nào.",
   "Có những yếu tố giống nhau nên loại bỏ hoàn toàn sự đấu tranh giữa chúng.",
   "Không có bất kỳ yếu tố chung nào và luôn tồn tại biệt lập tuyệt đối."
  ],
  "a": 0
 },
 {
  "n": 250,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Định nghĩa nào thể hiện đầy đủ các đặc trưng cơ bản của thực tiễn?",
  "o": [
   "Hoạt động vật chất có mục đích, mang tính lịch sử – xã hội nhằm cải tạo tự nhiên và xã hội.",
   "Hoạt động tinh thần có mục đích, mang tính lịch sử – xã hội nhằm xây dựng hình ảnh tự nhiên và xã hội.",
   "Hoạt động bản năng có tính sinh học, nhằm thích nghi thụ động với những điều kiện sẵn có trong môi trường tự nhiên.",
   "Hoạt động suy luận có tính trừu tượng, nhằm liên kết các phán đoán thành kết luận mới trong quá trình tư duy."
  ],
  "a": 0
 },
 {
  "n": 251,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tính lịch sử – xã hội của thực tiễn được hiểu như thế nào?",
  "o": [
   "Thực tiễn diễn ra trong quan hệ xã hội và chịu điều kiện lịch sử cụ thể.",
   "Thực tiễn diễn ra ngoài quan hệ xã hội và không chịu điều kiện lịch sử cụ thể.",
   "Thực tiễn hoàn toàn giống nhau ở mọi thời đại, không có sự phát triển và kế thừa.",
   "Thực tiễn chỉ là hoạt động bản năng cá thể, không có sự truyền lại kinh nghiệm."
  ],
  "a": 0
 },
 {
  "n": 252,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Xét cấu trúc của hoạt động thực tiễn, những yếu tố cơ bản nào được phân biệt?",
  "o": [
   "Mục đích, phương tiện và kết quả.",
   "Cảm giác, tri giác và biểu tượng.",
   "Khái niệm, phán đoán và suy luận.",
   "Tiềm thức, vô thức và tình cảm."
  ],
  "a": 0
 },
 {
  "n": 253,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Quan hệ giữa ba hình thức cơ bản của thực tiễn được hiểu như thế nào?",
  "o": [
   "Tác động qua lại; sản xuất vật chất giữ vai trò cơ bản, quyết định.",
   "Tách rời nhau; sản xuất vật chất không liên hệ với những hình thức khác.",
   "Đồng nhất nhau; không thể phân biệt chức năng của từng hình thức hoạt động.",
   "Loại trừ nhau; phát triển hình thức này phải xóa bỏ các hình thức khác."
  ],
  "a": 0
 },
 {
  "n": 254,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Hoạt động tổ chức phong trào nhằm cải thiện các quan hệ xã hội thuộc hình thức thực tiễn nào?",
  "o": [
   "Hoạt động chính trị – xã hội.",
   "Hoạt động thực nghiệm khoa học.",
   "Hoạt động sản xuất vật chất.",
   "Hoạt động tư duy lý luận."
  ],
  "a": 0
 },
 {
  "n": 255,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Việc chế tạo kính hiển vi và kính thiên văn giúp mở rộng khả năng quan sát cho thấy điều gì?",
  "o": [
   "Thực tiễn tạo phương tiện hỗ trợ sự phát triển của nhận thức.",
   "Thực tiễn thay thế hoàn toàn mọi hoạt động tư duy của con người.",
   "Nhận thức phát triển độc lập tuyệt đối với mọi phương tiện vật chất.",
   "Nhận thức chỉ là cảm giác sẵn có, không thể có thêm tri thức mới."
  ],
  "a": 0
 },
 {
  "n": 256,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Điều kiện bảo đảm kết luận suy luận đúng về nội dung gồm những yếu tố nào?",
  "o": [
   "Tiền đề chân thực và việc tuân thủ đúng các quy tắc lôgíc.",
   "Tiền đề chân thực và việc bỏ qua các quy tắc lôgíc hình thức.",
   "Tiền đề tùy ý và việc tuân thủ đúng các quy tắc lôgíc hình thức.",
   "Tiền đề tùy ý và sự đồng tình của những người tham gia thảo luận."
  ],
  "a": 0
 },
 {
  "n": 257,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tính tuyệt đối của thực tiễn với tư cách tiêu chuẩn chân lý được hiểu như thế nào?",
  "o": [
   "Thực tiễn là tiêu chuẩn khách quan duy nhất kiểm tra tính chân thực của tri thức.",
   "Thực tiễn mỗi thời điểm đều đủ kiểm tra toàn bộ mọi tri thức đã có của người.",
   "Thực tiễn chỉ xác nhận đúng sai theo sự tán thành của số đông trong xã hội.",
   "Thực tiễn không cần phát triển vì mọi kết quả kiểm tra đều bất biến tuyệt đối."
  ],
  "a": 0
 },
 {
  "n": 258,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Chân lý tuyệt đối được hiểu theo nội dung nào?",
  "o": [
   "Tri thức phản ánh đầy đủ, toàn diện hiện thực khách quan trong phạm vi được xác định.",
   "Tri thức phản ánh sai hiện thực nhưng được nhiều người đồng ý trong một thời kỳ.",
   "Tri thức đúng nhưng còn chưa đầy đủ do những giới hạn của điều kiện lịch sử.",
   "Tri thức chỉ có lợi cho cá nhân mà không cần phù hợp với hiện thực khách quan."
  ],
  "a": 0
 },
 {
  "n": 259,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Thừa nhận tính tương đối của chân lý phải gắn với yêu cầu nào?",
  "o": [
   "Thừa nhận nội dung đúng khách quan và những giới hạn lịch sử của tri thức.",
   "Phủ nhận nội dung đúng khách quan vì mọi tri thức đều bị giới hạn lịch sử.",
   "Coi mọi tri thức đều chỉ là ý kiến tùy ý nên không phân biệt đúng sai.",
   "Coi mọi tri thức đúng đều hoàn chỉnh tuyệt đối nên không cần bổ sung nữa."
  ],
  "a": 0
 },
 {
  "n": 260,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Nhận thức lý luận được xác định theo đặc điểm nào?",
  "o": [
   "Khái quát bản chất, quy luật qua các hình thức tư duy trừu tượng.",
   "Chỉ ghi nhận trực tiếp những biểu hiện riêng lẻ qua các giác quan.",
   "Chỉ lưu giữ nguyên vẹn những trải nghiệm cá nhân trong sinh hoạt hằng ngày.",
   "Chỉ dựa vào niềm tin có sẵn không cần tài liệu kinh nghiệm nào."
  ],
  "a": 0
 },
 {
  "n": 261,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Nhận thức thông thường được hình thành chủ yếu như thế nào?",
  "o": [
   "Tự phát, trực tiếp trong các hoạt động hằng ngày của con người.",
   "Tự giác, có hệ thống nhằm khám phá quy luật của đối tượng nghiên cứu.",
   "Độc lập hoàn toàn với mọi hoạt động và trải nghiệm của con người.",
   "Có sẵn từ khi sinh ra, không cần tham gia các hoạt động đời sống."
  ],
  "a": 0
 },
 {
  "n": 262,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao nhận thức lý tính cần gắn với thực tiễn và được thực tiễn kiểm nghiệm?",
  "o": [
   "Tư duy trừu tượng có khả năng khái quát nhưng cũng có nguy cơ xa rời hiện thực.",
   "Tư duy trừu tượng không có khả năng phản ánh bản chất hoặc quy luật của hiện thực.",
   "Tư duy trừu tượng luôn đúng tuyệt đối nên không cần kiểm tra bằng những dữ kiện thực tế.",
   "Tư duy trừu tượng chỉ là cảm giác trực tiếp nên không có đặc điểm khác nhận thức cảm tính."
  ],
  "a": 0
 },
 {
  "n": 263,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Khi kết quả nhận thức được kiểm nghiệm trong thực tiễn, quá trình nhận thức tiếp tục như thế nào?",
  "o": [
   "Kết thúc một vòng khâu và mở ra vòng khâu nhận thức mới sâu sắc hơn.",
   "Kết thúc vĩnh viễn vì mọi bản chất và quy luật đều được nhận thức đầy đủ.",
   "Quay lại nguyên trạng ban đầu vì nhận thức không có sự phát triển qua thực tiễn.",
   "Loại bỏ hoàn toàn tri thức cũ vì mọi kết quả trước đó đều không có giá trị."
  ],
  "a": 0
 },
 {
  "n": 264,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao không thể đồng nhất chân lý với bản thân sự vật khách quan?",
  "o": [
   "Chân lý là tri thức phản ánh đúng sự vật, không phải bản thân sự vật.",
   "Chân lý là ý muốn tạo ra sự vật, không cần sự tồn tại của sự vật.",
   "Chân lý là tên gọi tùy ý của sự vật, không cần nội dung đúng khách quan.",
   "Chân lý là cảm giác riêng của cá nhân, không cần được thực tiễn kiểm nghiệm."
  ],
  "a": 0
 },
 {
  "n": 265,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một đơn vị sao chép nguyên xi kinh nghiệm thành công của nơi khác, không xét điều kiện địa phương. Đây là biểu hiện nào?",
  "o": [
   "Giáo điều kinh nghiệm do vận dụng máy móc và thiếu quan điểm lịch sử – cụ thể.",
   "Kinh nghiệm chủ nghĩa do phủ nhận mọi giá trị của kinh nghiệm và hoạt động thực tiễn.",
   "Thống nhất lý luận với thực tiễn do vận dụng sáng tạo phù hợp những điều kiện mới.",
   "Tôn trọng khách quan do phân tích đầy đủ cơ sở và giới hạn của kinh nghiệm."
  ],
  "a": 0
 },
 {
  "n": 266,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tuyệt đối hóa nhận thức cảm tính, hạ thấp hoặc phủ nhận nhận thức lý tính dẫn đến khuynh hướng nào?",
  "o": [
   "Khuynh hướng duy cảm.",
   "Khuynh hướng duy lý.",
   "Khuynh hướng biện chứng.",
   "Khuynh hướng toàn diện."
  ],
  "a": 0
 },
 {
  "n": 267,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Tuyệt đối hóa nhận thức lý tính, hạ thấp hoặc phủ nhận nhận thức cảm tính dẫn đến khuynh hướng nào?",
  "o": [
   "Khuynh hướng duy lý cực đoan.",
   "Khuynh hướng duy cảm cực đoan.",
   "Khuynh hướng nhận thức biện chứng.",
   "Khuynh hướng nhận thức toàn diện."
  ],
  "a": 0
 },
 {
  "n": 268,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Một phán đoán đơn được biểu hiện thành mệnh đề với những thành phần cơ bản nào?",
  "o": [
   "Lượng từ, chủ từ, hệ từ và vị từ.",
   "Cảm giác, tri giác, biểu tượng và khái niệm.",
   "Nguyên nhân, kết quả, nội dung và hình thức.",
   "Mục đích, phương tiện, hành động và kết quả."
  ],
  "a": 0
 },
 {
  "n": 269,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Dựa vào mức độ phổ quát của tri thức về đối tượng, những loại phán đoán nào được phân biệt?",
  "o": [
   "Phán đoán đơn nhất, phán đoán đặc thù và phán đoán phổ biến.",
   "Phán đoán trực tiếp, phán đoán cảm tính và phán đoán biểu tượng.",
   "Phán đoán vật chất, phán đoán sinh học và phán đoán hóa học.",
   "Phán đoán mục đích, phán đoán phương tiện và phán đoán kết quả."
  ],
  "a": 0
 },
 {
  "n": 270,
  "p": "Phần VI Câu hỏi bổ sung",
  "q": "Vì sao khái niệm cần vận động, phát triển trong quá trình nhận thức?",
  "o": [
   "Để phản ánh phù hợp sự biến đổi của đối tượng và thực tiễn.",
   "Để mọi chủ thể có thể tùy ý thay đổi nội dung theo sở thích.",
   "Để khái niệm tách khỏi đối tượng và không cần căn cứ vào hiện thực.",
   "Để loại bỏ hoàn toàn những kết quả khái quát từ kinh nghiệm trước đó."
  ],
  "a": 0
 }
];
