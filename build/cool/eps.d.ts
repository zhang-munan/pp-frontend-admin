declare namespace Eps {
	interface AiConversationEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 模式
		 */
		mode?: number;

		/**
		 * 分类
		 */
		kind?: number;

		/**
		 * 关联档案类型
		 */
		targetType?: number;

		/**
		 * 关联档案ID
		 */
		targetId?: number;

		/**
		 * 标题
		 */
		title?: string;

		/**
		 * 封面图
		 */
		cover?: string;

		/**
		 * 最近一次回答摘要
		 */
		summary?: string;

		/**
		 * 消息条数
		 */
		messageCount?: number;

		/**
		 * 最近消息时间
		 */
		lastTime?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface AiMessageEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 会话ID
		 */
		conversationId?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 角色
		 */
		role?: number;

		/**
		 * 文本内容
		 */
		content?: string;

		/**
		 * 图片
		 */
		image?: string;

		/**
		 * 结构化结果JSON
		 */
		structured?: string;

		/**
		 * 模型
		 */
		model?: string;

		/**
		 * 输入token
		 */
		promptTokens?: number;

		/**
		 * 输出token
		 */
		completionTokens?: number;

		/**
		 * 内容安全
		 */
		secStatus?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface AiUsageEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 日期
		 */
		date?: string;

		/**
		 * 类型
		 */
		kind?: number;

		/**
		 * 已用次数
		 */
		used?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface BaseSysDepartmentEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 部门名称
		 */
		name?: string;

		/**
		 * 创建者ID
		 */
		userId?: number;

		/**
		 * 上级部门ID
		 */
		parentId?: number;

		/**
		 * 排序
		 */
		orderNum?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface BaseSysLogEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 行为
		 */
		action?: string;

		/**
		 * ip
		 */
		ip?: string;

		/**
		 * 参数
		 */
		params?: any;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 姓名
		 */
		name?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface BaseSysMenuEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 父菜单ID
		 */
		parentId?: number;

		/**
		 * 菜单名称
		 */
		name?: string;

		/**
		 * 菜单地址
		 */
		router?: string;

		/**
		 * 权限标识
		 */
		perms?: string;

		/**
		 * 类型 0-目录 1-菜单 2-按钮
		 */
		type?: number;

		/**
		 * 图标
		 */
		icon?: string;

		/**
		 * 排序
		 */
		orderNum?: number;

		/**
		 * 视图地址
		 */
		viewPath?: string;

		/**
		 * 路由缓存
		 */
		keepAlive?: boolean;

		/**
		 * 是否显示
		 */
		isShow?: boolean;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface BaseSysParamEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 键
		 */
		keyName?: string;

		/**
		 * 名称
		 */
		name?: string;

		/**
		 * 数据
		 */
		data?: string;

		/**
		 * 数据类型 0-字符串 1-富文本 2-文件
		 */
		dataType?: number;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface BaseSysRoleEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: string;

		/**
		 * 名称
		 */
		name?: string;

		/**
		 * 角色标签
		 */
		label?: string;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 数据权限是否关联上下级
		 */
		relevance?: boolean;

		/**
		 * 菜单权限
		 */
		menuIdList?: any;

		/**
		 * 部门权限
		 */
		departmentIdList?: any;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface BaseSysUserEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 部门ID
		 */
		departmentId?: number;

		/**
		 * 创建者ID
		 */
		userId?: number;

		/**
		 * 姓名
		 */
		name?: string;

		/**
		 * 用户名
		 */
		username?: string;

		/**
		 * 密码
		 */
		password?: string;

		/**
		 * 密码版本, 作用是改完密码，让原来的token失效
		 */
		passwordV?: number;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 头像
		 */
		headImg?: string;

		/**
		 * 手机
		 */
		phone?: string;

		/**
		 * 邮箱
		 */
		email?: string;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 状态 0-禁用 1-启用
		 */
		status?: number;

		/**
		 * socketId
		 */
		socketId?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface DictInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 类型ID
		 */
		typeId?: number;

		/**
		 * 名称
		 */
		name?: string;

		/**
		 * 值
		 */
		value?: string;

		/**
		 * 排序
		 */
		orderNum?: number;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 父ID
		 */
		parentId?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface DictTypeEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 名称
		 */
		name?: string;

		/**
		 * 标识
		 */
		key?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface FamilyMemberEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 主人用户ID
		 */
		ownerId?: number;

		/**
		 * 成员用户ID（接受邀请后写入）
		 */
		memberUserId?: number;

		/**
		 * 邀请码
		 */
		inviteCode?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 邀请过期时间
		 */
		expireTime?: string;

		/**
		 * 加入时间
		 */
		joinTime?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		ownerName?: string;

		/**
		 * 昵称
		 */
		memberName?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface FeedbackInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 反馈类型
		 */
		type?: number;

		/**
		 * 反馈内容
		 */
		content?: string;

		/**
		 * 截图
		 */
		images?: any;

		/**
		 * 联系方式
		 */
		contact?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 管理员回复
		 */
		reply?: string;

		/**
		 * 回复时间
		 */
		replyTime?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		userNickName?: string;

		/**
		 * 手机号
		 */
		userPhone?: string;

		/**
		 * 头像
		 */
		userAvatarUrl?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface MemberInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 按订单排列的剩余会员区间
		 */
		storageTerms?: string;

		/**
		 * 终身会员容量 MB
		 */
		lifetimeMB?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 到期时间
		 */
		expireTime?: string;

		/**
		 * 终身会员
		 */
		isLifetime?: number;

		/**
		 * 已享首年优惠
		 */
		firstYearUsed?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 头像
		 */
		avatarUrl?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface MemberLogEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 类型
		 */
		type?: number;

		/**
		 * 变更天数，终身为 -1
		 */
		days?: number;

		/**
		 * 变更后到期时间
		 */
		expireTime?: string;

		/**
		 * 变更后是否终身
		 */
		isLifetime?: number;

		/**
		 * 关联订单ID
		 */
		orderId?: number;

		/**
		 * 操作人（后台管理员ID）
		 */
		operatorId?: number;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface MessageInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 类型
		 */
		type?: number;

		/**
		 * 分类（water/fertilize/vaccine/deworm/medication/member/order/family/system）
		 */
		category?: string;

		/**
		 * 标题
		 */
		title?: string;

		/**
		 * 内容
		 */
		content?: string;

		/**
		 * 配图
		 */
		image?: string;

		/**
		 * 关联业务（plant/pet/pet_health/order/family）
		 */
		bizType?: string;

		/**
		 * 关联业务ID
		 */
		bizId?: number;

		/**
		 * 点击跳转的小程序页面
		 */
		page?: string;

		/**
		 * 去重键
		 */
		dedupeKey?: string;

		/**
		 * 已读
		 */
		readFlag?: number;

		/**
		 * 推送状态
		 */
		pushStatus?: number;

		/**
		 * 推送渠道
		 */
		pushChannel?: number;

		/**
		 * 推送失败原因
		 */
		pushError?: string;

		/**
		 * 扩展数据（JSON，预留商品卡片等）
		 */
		extra?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface MessageSubscribeEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 模板标识（care/medication）
		 */
		templateKey?: string;

		/**
		 * 剩余可发送次数
		 */
		remainCount?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface OrderInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: BigInt;

		/**
		 * 订单编号
		 */
		orderNo?: string;

		/**
		 * 订单类型
		 */
		orderType?: number;

		/**
		 * 商品ID
		 */
		productId?: BigInt;

		/**
		 * 商品名称
		 */
		productName?: string;

		/**
		 * 数量
		 */
		quantity?: number;

		/**
		 * 商品原价（分）
		 */
		originalPrice?: BigInt;

		/**
		 * 优惠金额（分）
		 */
		discountAmount?: BigInt;

		/**
		 * 实付金额（分）
		 */
		payAmount?: BigInt;

		/**
		 * 支付方式
		 */
		payMethod?: number;

		/**
		 * 订单状态
		 */
		status?: number;

		/**
		 * 支付时间
		 */
		payTime?: Date;

		/**
		 * 第三方支付流水号
		 */
		tradeNo?: string;

		/**
		 * 下单快照（套餐类型、天数、是否首年优惠）
		 */
		payParams?: string;

		/**
		 * 退款金额（分）
		 */
		refundAmount?: BigInt;

		/**
		 * 退款时间
		 */
		refundTime?: Date;

		/**
		 * 退款原因
		 */
		refundReason?: string;

		/**
		 * 退款状态
		 */
		refundStatus?: number;

		/**
		 * 退款申请时间
		 */
		refundApplyTime?: Date;

		/**
		 * 退款审批时间
		 */
		refundAuditTime?: Date;

		/**
		 * 退款审批人ID
		 */
		refundAuditUserId?: BigInt;

		/**
		 * 退款拒绝或失败原因
		 */
		refundRejectReason?: string;

		/**
		 * 商户退款单号
		 */
		refundNo?: string;

		/**
		 * 下单平台
		 */
		platform?: string;

		/**
		 * 客户端IP
		 */
		clientIp?: string;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		userNickName?: string;

		/**
		 * 手机号
		 */
		userPhone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface ProductInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 套餐名称
		 */
		name?: string;

		/**
		 * 副标题/宣传语
		 */
		subtitle?: string;

		/**
		 * 套餐类型
		 */
		planType?: number;

		/**
		 * 账号基础容量或扩容包增量 MB
		 */
		storageMB?: number;

		/**
		 * 会员天数（终身卡忽略）
		 */
		durationDays?: number;

		/**
		 * 角标内容
		 */
		tagContent?: string;

		/**
		 * 角标背景色
		 */
		tagBackgroundColor?: string;

		/**
		 * 套餐描述
		 */
		description?: string;

		/**
		 * 原价（分）
		 */
		originalPrice?: BigInt;

		/**
		 * 售价（分）
		 */
		sellPrice?: BigInt;

		/**
		 * 首年优惠价（分，仅年卡、0 表示无优惠）
		 */
		firstPrice?: BigInt;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 排序
		 */
		sortOrder?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PetInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 宠物昵称
		 */
		name?: string;

		/**
		 * 物种
		 */
		species?: number;

		/**
		 * 品种
		 */
		breed?: string;

		/**
		 * 头像
		 */
		avatar?: string;

		/**
		 * 性别
		 */
		gender?: number;

		/**
		 * 生日
		 */
		birthday?: string;

		/**
		 * 到家日
		 */
		arriveDate?: string;

		/**
		 * 绝育状态
		 */
		neutered?: number;

		/**
		 * 简介
		 */
		description?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 共享给家庭成员
		 */
		shared?: number;

		/**
		 * 数据来源
		 */
		sourceType?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PetHealthEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 宠物ID
		 */
		petId?: number;

		/**
		 * 记录类型
		 */
		type?: number;

		/**
		 * 项目名称（疫苗名/驱虫药名/医院等）
		 */
		itemName?: string;

		/**
		 * 分类细分
		 */
		subType?: string;

		/**
		 * 发生日期
		 */
		occurDate?: string;

		/**
		 * 数值（体重kg/剂量等）
		 */
		value?: number;

		/**
		 * 单位
		 */
		unit?: string;

		/**
		 * 周期天数（0=不循环，疫苗/驱虫用）
		 */
		cycleDays?: number;

		/**
		 * 下次日期（自动计算）
		 */
		nextDate?: string;

		/**
		 * 提醒已被后续记录接替
		 */
		closed?: number;

		/**
		 * 用药时间点（JSON 数组，HH:mm）
		 */
		doseTimes?: string;

		/**
		 * 疗程结束日期（用药）
		 */
		endDate?: string;

		/**
		 * 发生时间 HH:mm（打卡等）
		 */
		occurTime?: string;

		/**
		 * 用量/每次剂量（驱虫、用药）
		 */
		dosage?: string;

		/**
		 * 医院（就医、疫苗）
		 */
		hospital?: string;

		/**
		 * 诊断/情况（就医）
		 */
		diagnosis?: string;

		/**
		 * 费用（元）
		 */
		cost?: number;

		/**
		 * 是否提醒（疫苗/驱虫/用药）
		 */
		remind?: number;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 附件（照片）
		 */
		attachments?: string;

		/**
		 * 数据来源
		 */
		sourceType?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 宠物昵称
		 */
		petName?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PlantInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 植物昵称
		 */
		name?: string;

		/**
		 * 品种名称
		 */
		speciesName?: string;

		/**
		 * 品种库ID
		 */
		speciesId?: number;

		/**
		 * 照片
		 */
		avatar?: string;

		/**
		 * 摆放位置
		 */
		location?: number;

		/**
		 * 到家日
		 */
		arriveDate?: string;

		/**
		 * 浇水周期（天）
		 */
		waterCycleDays?: number;

		/**
		 * 按季节自动调整浇水周期
		 */
		autoSeason?: number;

		/**
		 * 单株浇水提醒时间 HH:mm，空值沿用账户设置
		 */
		waterRemindTime?: string;

		/**
		 * 逾期后继续提醒浇水
		 */
		waterOverdueRemind?: number;

		/**
		 * 上次浇水日期
		 */
		lastWaterDate?: string;

		/**
		 * 下次浇水日期（自动计算）
		 */
		nextWaterDate?: string;

		/**
		 * 施肥周期（天，0=不提醒）
		 */
		fertilizeCycleDays?: number;

		/**
		 * 上次施肥日期
		 */
		lastFertilizeDate?: string;

		/**
		 * 下次施肥日期（自动计算）
		 */
		nextFertilizeDate?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 备注
		 */
		description?: string;

		/**
		 * 共享给家庭成员
		 */
		shared?: number;

		/**
		 * 数据来源
		 */
		sourceType?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PlantSpeciesEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 品种名
		 */
		name?: string;

		/**
		 * 别名
		 */
		alias?: string;

		/**
		 * 学名
		 */
		scientificName?: string;

		/**
		 * 品种配图 URL
		 */
		imageUrl?: string;

		/**
		 * 浇水周期（天）
		 */
		waterCycleDays?: number;

		/**
		 * 季节调整（JSON：夏/冬天数）
		 */
		seasonAdjust?: string;

		/**
		 * 施肥周期（天，0=不需要）
		 */
		fertilizeCycleDays?: number;

		/**
		 * 光照需求
		 */
		light?: number;

		/**
		 * 难度
		 */
		difficulty?: number;

		/**
		 * 养护要点
		 */
		tips?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 来源
		 */
		source?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PlantGuideEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 品种ID（空=通用）
		 */
		speciesId?: number;

		/**
		 * 品种名（冗余展示）
		 */
		speciesName?: string;

		/**
		 * 分区
		 */
		section?: number;

		/**
		 * 一句话要点
		 */
		title?: string;

		/**
		 * 正文
		 */
		content?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 来源
		 */
		source?: number;

		/**
		 * 排序
		 */
		sort?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PlantDiseaseEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 症状名（如黄叶）
		 */
		name?: string;

		/**
		 * 症状描述
		 */
		symptom?: string;

		/**
		 * 可能原因
		 */
		causes?: string;

		/**
		 * 抢救步骤（JSON 数组：[{title, content}]）
		 */
		steps?: string;

		/**
		 * 配图
		 */
		image?: string;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 来源
		 */
		source?: number;

		/**
		 * 排序
		 */
		sort?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PlantCareEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 植物ID
		 */
		plantId?: number;

		/**
		 * 记录类型
		 */
		type?: number;

		/**
		 * 发生日期
		 */
		occurDate?: string;

		/**
		 * 照片和视频地址
		 */
		attachments?: string;

		/**
		 * 照片
		 */
		photo?: string;

		/**
		 * 植株高度（cm）
		 */
		height?: number;

		/**
		 * 成长里程碑（新叶/开花/长高/换盆）
		 */
		milestone?: string;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 植物昵称
		 */
		plantName?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface PluginInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 名称
		 */
		name?: string;

		/**
		 * 简介
		 */
		description?: string;

		/**
		 * Key名
		 */
		keyName?: string;

		/**
		 * Hook
		 */
		hook?: string;

		/**
		 * 描述
		 */
		readme?: string;

		/**
		 * 版本
		 */
		version?: string;

		/**
		 * Logo(base64)
		 */
		logo?: string;

		/**
		 * 作者
		 */
		author?: string;

		/**
		 * 状态 0-禁用 1-启用
		 */
		status?: number;

		/**
		 * 内容
		 */
		content?: any;

		/**
		 * ts内容
		 */
		tsContent?: any;

		/**
		 * 插件的plugin.json
		 */
		pluginJson?: any;

		/**
		 * 配置
		 */
		config?: any;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface RecycleDataEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 表
		 */
		entityInfo?: any;

		/**
		 * 操作人
		 */
		userId?: number;

		/**
		 * 被删除的数据
		 */
		data?: any;

		/**
		 * 请求的接口
		 */
		url?: string;

		/**
		 * 请求参数
		 */
		params?: any;

		/**
		 * 删除数据条数
		 */
		count?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 姓名
		 */
		userName?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface SpaceInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 地址
		 */
		url?: string;

		/**
		 * 类型
		 */
		type?: string;

		/**
		 * 分类ID
		 */
		classifyId?: number;

		/**
		 * 文件id
		 */
		fileId?: string;

		/**
		 * 文件名
		 */
		name?: string;

		/**
		 * 文件大小
		 */
		size?: number;

		/**
		 * 文档版本
		 */
		version?: number;

		/**
		 * 文件位置
		 */
		key?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface SpaceTypeEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 类别名称
		 */
		name?: string;

		/**
		 * 父分类ID
		 */
		parentId?: number;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface TaskInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 任务ID
		 */
		jobId?: string;

		/**
		 * 任务配置
		 */
		repeatConf?: string;

		/**
		 * 名称
		 */
		name?: string;

		/**
		 * cron
		 */
		cron?: string;

		/**
		 * 最大执行次数 不传为无限次
		 */
		limit?: number;

		/**
		 * 每间隔多少毫秒执行一次 如果cron设置了 这项设置就无效
		 */
		every?: number;

		/**
		 * 备注
		 */
		remark?: string;

		/**
		 * 状态 0-停止 1-运行
		 */
		status?: number;

		/**
		 * 开始时间
		 */
		startDate?: Date;

		/**
		 * 结束时间
		 */
		endDate?: Date;

		/**
		 * 数据
		 */
		data?: string;

		/**
		 * 执行的service实例ID
		 */
		service?: string;

		/**
		 * 状态 0-系统 1-用户
		 */
		type?: number;

		/**
		 * 下一次执行时间
		 */
		nextRunTime?: Date;

		/**
		 * 状态 0-cron 1-时间间隔
		 */
		taskType?: number;

		/**
		 * undefined
		 */
		lastExecuteTime?: Date;

		/**
		 * undefined
		 */
		lockExpireTime?: Date;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface UserAddressEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 用户ID
		 */
		userId?: number;

		/**
		 * 联系人
		 */
		contact?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 省
		 */
		province?: string;

		/**
		 * 市
		 */
		city?: string;

		/**
		 * 区
		 */
		district?: string;

		/**
		 * 地址
		 */
		address?: string;

		/**
		 * 是否默认
		 */
		isDefault?: boolean;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	interface UserInfoEntity {
		/**
		 * ID
		 */
		id?: number;

		/**
		 * 登录唯一ID
		 */
		unionid?: string;

		/**
		 * 头像
		 */
		avatarUrl?: string;

		/**
		 * 昵称
		 */
		nickName?: string;

		/**
		 * 手机号
		 */
		phone?: string;

		/**
		 * 性别
		 */
		gender?: number;

		/**
		 * 状态
		 */
		status?: number;

		/**
		 * 登录方式
		 */
		loginType?: number;

		/**
		 * 密码
		 */
		password?: string;

		/**
		 * 介绍
		 */
		description?: string;

		/**
		 * 创建时间
		 */
		createTime?: string;

		/**
		 * 更新时间
		 */
		updateTime?: string;

		/**
		 * 任意键值
		 */
		[key: string]: any;
	}

	type json = any;

	interface PagePagination {
		size: number;
		page: number;
		total: number;
		[key: string]: any;
	}

	interface PageResponse<T> {
		pagination: PagePagination;
		list: T[];
		[key: string]: any;
	}

	interface AiConversationPageResponse {
		pagination: PagePagination;
		list: AiConversationEntity[];
	}

	interface AiMessagePageResponse {
		pagination: PagePagination;
		list: AiMessageEntity[];
	}

	interface AiUsagePageResponse {
		pagination: PagePagination;
		list: AiUsageEntity[];
	}

	interface BaseSysLogPageResponse {
		pagination: PagePagination;
		list: BaseSysLogEntity[];
	}

	interface BaseSysMenuPageResponse {
		pagination: PagePagination;
		list: BaseSysMenuEntity[];
	}

	interface BaseSysParamPageResponse {
		pagination: PagePagination;
		list: BaseSysParamEntity[];
	}

	interface BaseSysRolePageResponse {
		pagination: PagePagination;
		list: BaseSysRoleEntity[];
	}

	interface BaseSysUserPageResponse {
		pagination: PagePagination;
		list: BaseSysUserEntity[];
	}

	interface DictInfoPageResponse {
		pagination: PagePagination;
		list: DictInfoEntity[];
	}

	interface DictTypePageResponse {
		pagination: PagePagination;
		list: DictTypeEntity[];
	}

	interface FamilyMemberPageResponse {
		pagination: PagePagination;
		list: FamilyMemberEntity[];
	}

	interface FeedbackInfoPageResponse {
		pagination: PagePagination;
		list: FeedbackInfoEntity[];
	}

	interface MemberInfoPageResponse {
		pagination: PagePagination;
		list: MemberInfoEntity[];
	}

	interface MemberLogPageResponse {
		pagination: PagePagination;
		list: MemberLogEntity[];
	}

	interface MessageInfoPageResponse {
		pagination: PagePagination;
		list: MessageInfoEntity[];
	}

	interface MessageSubscribePageResponse {
		pagination: PagePagination;
		list: MessageSubscribeEntity[];
	}

	interface OrderInfoPageResponse {
		pagination: PagePagination;
		list: OrderInfoEntity[];
	}

	interface OrderProductPageResponse {
		pagination: PagePagination;
		list: ProductInfoEntity[];
	}

	interface PetInfoPageResponse {
		pagination: PagePagination;
		list: PetInfoEntity[];
	}

	interface PetHealthPageResponse {
		pagination: PagePagination;
		list: PetHealthEntity[];
	}

	interface PlantInfoPageResponse {
		pagination: PagePagination;
		list: PlantInfoEntity[];
	}

	interface PlantSpeciesPageResponse {
		pagination: PagePagination;
		list: PlantSpeciesEntity[];
	}

	interface PlantGuidePageResponse {
		pagination: PagePagination;
		list: PlantGuideEntity[];
	}

	interface PlantDiseasePageResponse {
		pagination: PagePagination;
		list: PlantDiseaseEntity[];
	}

	interface PlantCarePageResponse {
		pagination: PagePagination;
		list: PlantCareEntity[];
	}

	interface PluginInfoPageResponse {
		pagination: PagePagination;
		list: PluginInfoEntity[];
	}

	interface RecycleDataPageResponse {
		pagination: PagePagination;
		list: RecycleDataEntity[];
	}

	interface SpaceInfoPageResponse {
		pagination: PagePagination;
		list: SpaceInfoEntity[];
	}

	interface SpaceTypePageResponse {
		pagination: PagePagination;
		list: SpaceTypeEntity[];
	}

	interface TaskInfoPageResponse {
		pagination: PagePagination;
		list: TaskInfoEntity[];
	}

	interface UserAddressPageResponse {
		pagination: PagePagination;
		list: UserAddressEntity[];
	}

	interface UserInfoPageResponse {
		pagination: PagePagination;
		list: UserInfoEntity[];
	}

	interface AiConversation {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<AiConversationEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<AiConversationEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<AiConversationPageResponse>;

		/**
		 * 权限标识
		 */
		permission: { delete: string; info: string; list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { delete: boolean; info: boolean; list: boolean; page: boolean };

		request: Request;
	}

	interface AiMessage {
		/**
		 * 单个信息
		 */
		info(data?: any): Promise<AiMessageEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<AiMessageEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<AiMessagePageResponse>;

		/**
		 * 权限标识
		 */
		permission: { info: string; list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { info: boolean; list: boolean; page: boolean };

		request: Request;
	}

	interface AiUsage {
		/**
		 * 列表查询
		 */
		list(data?: any): Promise<AiUsageEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<AiUsagePageResponse>;

		/**
		 * 权限标识
		 */
		permission: { list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { list: boolean; page: boolean };

		request: Request;
	}

	interface BaseCoding {
		/**
		 * 获取模块目录结构
		 */
		getModuleTree(data?: any): Promise<any>;

		/**
		 * 创建代码
		 */
		createCode(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: { getModuleTree: string; createCode: string };

		/**
		 * 权限状态
		 */
		_permission: { getModuleTree: boolean; createCode: boolean };

		request: Request;
	}

	interface BaseComm {
		/**
		 * 修改个人信息
		 */
		personUpdate(data?: any): Promise<any>;

		/**
		 * 文件上传模式
		 */
		uploadMode(data?: any): Promise<any>;

		/**
		 * 权限与菜单
		 */
		permmenu(data?: any): Promise<any>;

		/**
		 * 编程
		 */
		program(data?: any): Promise<any>;

		/**
		 * 个人信息
		 */
		person(data?: any): Promise<any>;

		/**
		 * 文件上传
		 */
		upload(data?: any): Promise<any>;

		/**
		 * 退出
		 */
		logout(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			personUpdate: string;
			uploadMode: string;
			permmenu: string;
			program: string;
			person: string;
			upload: string;
			logout: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			personUpdate: boolean;
			uploadMode: boolean;
			permmenu: boolean;
			program: boolean;
			person: boolean;
			upload: boolean;
			logout: boolean;
		};

		request: Request;
	}

	interface BaseOpen {
		/**
		 * 刷新token
		 */
		refreshToken(data?: any): Promise<any>;

		/**
		 * 验证码
		 */
		captcha(data?: any): Promise<any>;

		/**
		 * 登录
		 */
		login(data?: any): Promise<any>;

		/**
		 * 获得网页内容的参数值
		 */
		html(data?: any): Promise<any>;

		/**
		 * 实体信息与路径
		 */
		eps(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			refreshToken: string;
			captcha: string;
			login: string;
			html: string;
			eps: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			refreshToken: boolean;
			captcha: boolean;
			login: boolean;
			html: boolean;
			eps: boolean;
		};

		request: Request;
	}

	interface BaseSysDepartment {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 排序
		 */
		order(data?: any): Promise<any>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<BaseSysDepartmentEntity[]>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: { delete: string; update: string; order: string; list: string; add: string };

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			order: boolean;
			list: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface BaseSysLog {
		/**
		 * 日志保存时间
		 */
		setKeep(data?: any): Promise<any>;

		/**
		 * 获得日志保存时间
		 */
		getKeep(data?: any): Promise<any>;

		/**
		 * 清理
		 */
		clear(data?: any): Promise<any>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<BaseSysLogPageResponse>;

		/**
		 * 权限标识
		 */
		permission: { setKeep: string; getKeep: string; clear: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { setKeep: boolean; getKeep: boolean; clear: boolean; page: boolean };

		request: Request;
	}

	interface BaseSysMenu {
		/**
		 * 创建代码
		 */
		create(data?: any): Promise<any>;

		/**
		 * 导出
		 */
		export(data?: any): Promise<any>;

		/**
		 * 导入
		 */
		import(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 解析
		 */
		parse(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<BaseSysMenuEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<BaseSysMenuEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<BaseSysMenuPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			create: string;
			export: string;
			import: string;
			delete: string;
			update: string;
			parse: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			create: boolean;
			export: boolean;
			import: boolean;
			delete: boolean;
			update: boolean;
			parse: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface BaseSysParam {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 获得网页内容的参数值
		 */
		html(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<BaseSysParamEntity>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<BaseSysParamPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			html: string;
			info: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			html: boolean;
			info: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface BaseSysRole {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<BaseSysRoleEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<BaseSysRoleEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<BaseSysRolePageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface BaseSysUser {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 移动部门
		 */
		move(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<BaseSysUserEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<BaseSysUserEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<BaseSysUserPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			move: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			move: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface CareDashboard {
		/**
		 * 看板总览
		 */
		overview(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: { overview: string };

		/**
		 * 权限状态
		 */
		_permission: { overview: boolean };

		request: Request;
	}

	interface DictInfo {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 获得所有字典类型
		 */
		types(data?: any): Promise<any>;

		/**
		 * 获得字典数据
		 */
		data(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<DictInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<DictInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<DictInfoPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			types: string;
			data: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			types: boolean;
			data: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface DictType {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<DictTypeEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<DictTypeEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<DictTypePageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface FamilyMember {
		/**
		 * 单个信息
		 */
		info(data?: any): Promise<FamilyMemberEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<FamilyMemberEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<FamilyMemberPageResponse>;

		/**
		 * 权限标识
		 */
		permission: { info: string; list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { info: boolean; list: boolean; page: boolean };

		request: Request;
	}

	interface FeedbackInfo {
		/**
		 * 更新状态
		 */
		updateStatus(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 回复反馈
		 */
		reply(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<FeedbackInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<FeedbackInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<FeedbackInfoPageResponse>;

		/**
		 * 权限标识
		 */
		permission: {
			updateStatus: string;
			delete: string;
			reply: string;
			info: string;
			list: string;
			page: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			updateStatus: boolean;
			delete: boolean;
			reply: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
		};

		request: Request;
	}

	interface MemberInfo {
		/**
		 * 查看账号用量和有效扩容订单
		 */
		storage(data?: any): Promise<any>;

		/**
		 * 撤销会员
		 */
		revoke(data?: any): Promise<any>;

		/**
		 * 手动发放会员
		 */
		grant(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<MemberInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<MemberInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<MemberInfoPageResponse>;

		/**
		 * 权限标识
		 */
		permission: {
			storage: string;
			revoke: string;
			grant: string;
			info: string;
			list: string;
			page: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			storage: boolean;
			revoke: boolean;
			grant: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
		};

		request: Request;
	}

	interface MemberLog {
		/**
		 * 单个信息
		 */
		info(data?: any): Promise<MemberLogEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<MemberLogEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<MemberLogPageResponse>;

		/**
		 * 权限标识
		 */
		permission: { info: string; list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { info: boolean; list: boolean; page: boolean };

		request: Request;
	}

	interface MessageInfo {
		/**
		 * 立即执行一次提醒任务
		 */
		runReminder(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 发送系统消息
		 */
		send(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<MessageInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<MessageInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<MessageInfoPageResponse>;

		/**
		 * 权限标识
		 */
		permission: {
			runReminder: string;
			delete: string;
			send: string;
			info: string;
			list: string;
			page: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			runReminder: boolean;
			delete: boolean;
			send: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
		};

		request: Request;
	}

	interface MessageSubscribe {
		/**
		 * 同步服务号关注者
		 */
		syncFollowers(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<MessageSubscribeEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<MessageSubscribeEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<MessageSubscribePageResponse>;

		/**
		 * 权限标识
		 */
		permission: { syncFollowers: string; info: string; list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { syncFollowers: boolean; info: boolean; list: boolean; page: boolean };

		request: Request;
	}

	interface OrderInfo {
		/**
		 * 审批退款申请
		 */
		refundAudit(data?: any): Promise<any>;

		/**
		 * 重试微信退款
		 */
		retryRefund(data?: any): Promise<any>;

		/**
		 * 同步退款状态
		 */
		syncRefund(data?: any): Promise<any>;

		/**
		 * 关闭订单
		 */
		close(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<OrderInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<OrderInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<OrderInfoPageResponse>;

		/**
		 * 权限标识
		 */
		permission: {
			refundAudit: string;
			retryRefund: string;
			syncRefund: string;
			close: string;
			info: string;
			list: string;
			page: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			refundAudit: boolean;
			retryRefund: boolean;
			syncRefund: boolean;
			close: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
		};

		request: Request;
	}

	interface OrderProduct {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<ProductInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<ProductInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<OrderProductPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PetInfo {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PetInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PetInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PetInfoPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PetHealth {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PetHealthEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PetHealthEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PetHealthPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PlantInfo {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PlantInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PlantInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PlantInfoPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PlantSpecies {
		/**
		 * AI 批量生成品种参数（待审核）
		 */
		aiGenerate(data?: any): Promise<any>;

		/**
		 * 审核品种（0待审核 1发布 2驳回）
		 */
		review(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PlantSpeciesEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PlantSpeciesEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PlantSpeciesPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			aiGenerate: string;
			review: string;
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			aiGenerate: boolean;
			review: boolean;
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PlantGuide {
		/**
		 * AI 生成品种攻略草稿
		 */
		aiDraft(data?: any): Promise<any>;

		/**
		 * 审核攻略（0草稿 1待审核 2发布）
		 */
		review(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PlantGuideEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PlantGuideEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PlantGuidePageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			aiDraft: string;
			review: string;
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			aiDraft: boolean;
			review: boolean;
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PlantDisease {
		/**
		 * AI 生成病害急救草稿
		 */
		aiDraft(data?: any): Promise<any>;

		/**
		 * 审核病害急救（0草稿 1待审核 2发布）
		 */
		review(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PlantDiseaseEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PlantDiseaseEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PlantDiseasePageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			aiDraft: string;
			review: string;
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			aiDraft: boolean;
			review: boolean;
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface PlantCare {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PlantCareEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PlantCareEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PlantCarePageResponse>;

		/**
		 * 权限标识
		 */
		permission: { delete: string; update: string; info: string; list: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
		};

		request: Request;
	}

	interface PluginInfo {
		/**
		 * 安装插件
		 */
		install(data?: any): Promise<any>;

		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<PluginInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<PluginInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<PluginInfoPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			install: string;
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			install: boolean;
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface RecycleData {
		/**
		 * 恢复数据
		 */
		restore(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<RecycleDataEntity>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<RecycleDataPageResponse>;

		/**
		 * 权限标识
		 */
		permission: { restore: string; info: string; page: string };

		/**
		 * 权限状态
		 */
		_permission: { restore: boolean; info: boolean; page: boolean };

		request: Request;
	}

	interface SpaceInfo {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<SpaceInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<SpaceInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<SpaceInfoPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface SpaceType {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<SpaceTypeEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<SpaceTypeEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<SpaceTypePageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface TaskInfo {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 开始
		 */
		start(data?: any): Promise<any>;

		/**
		 * 执行一次
		 */
		once(data?: any): Promise<any>;

		/**
		 * 停止
		 */
		stop(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<TaskInfoEntity>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<TaskInfoPageResponse>;

		/**
		 * 日志
		 */
		log(data?: any): Promise<any>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			start: string;
			once: string;
			stop: string;
			info: string;
			page: string;
			log: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			start: boolean;
			once: boolean;
			stop: boolean;
			info: boolean;
			page: boolean;
			log: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface UserAddress {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<UserAddressEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<UserAddressEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<UserAddressPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface UserInfo {
		/**
		 * 删除
		 */
		delete(data?: any): Promise<any>;

		/**
		 * 修改
		 */
		update(data?: any): Promise<any>;

		/**
		 * 单个信息
		 */
		info(data?: any): Promise<UserInfoEntity>;

		/**
		 * 列表查询
		 */
		list(data?: any): Promise<UserInfoEntity[]>;

		/**
		 * 分页查询
		 */
		page(data?: any): Promise<UserInfoPageResponse>;

		/**
		 * 新增
		 */
		add(data?: any): Promise<any>;

		/**
		 * 权限标识
		 */
		permission: {
			delete: string;
			update: string;
			info: string;
			list: string;
			page: string;
			add: string;
		};

		/**
		 * 权限状态
		 */
		_permission: {
			delete: boolean;
			update: boolean;
			info: boolean;
			list: boolean;
			page: boolean;
			add: boolean;
		};

		request: Request;
	}

	interface RequestOptions {
		url: string;
		method?: "OPTIONS" | "GET" | "HEAD" | "POST" | "PUT" | "DELETE" | "TRACE" | "CONNECT";
		data?: any;
		params?: any;
		headers?: any;
		timeout?: number;
		[key: string]: any;
	}

	type Request = (options: RequestOptions) => Promise<any>;

	type DictKey = "brand" | "occupation";

	type Service = {
		request: Request;

		ai: { conversation: AiConversation; message: AiMessage; usage: AiUsage };
		base: {
			coding: BaseCoding;
			comm: BaseComm;
			open: BaseOpen;
			sys: {
				department: BaseSysDepartment;
				log: BaseSysLog;
				menu: BaseSysMenu;
				param: BaseSysParam;
				role: BaseSysRole;
				user: BaseSysUser;
			};
		};
		care: { dashboard: CareDashboard };
		dict: { info: DictInfo; type: DictType };
		family: { member: FamilyMember };
		feedback: { info: FeedbackInfo };
		member: { info: MemberInfo; log: MemberLog };
		message: { info: MessageInfo; subscribe: MessageSubscribe };
		order: { info: OrderInfo; product: OrderProduct };
		pet: { info: PetInfo; health: PetHealth };
		plant: {
			info: PlantInfo;
			species: PlantSpecies;
			guide: PlantGuide;
			disease: PlantDisease;
			care: PlantCare;
		};
		plugin: { info: PluginInfo };
		recycle: { data: RecycleData };
		space: { info: SpaceInfo; type: SpaceType };
		task: { info: TaskInfo };
		user: { address: UserAddress; info: UserInfo };
	};
}
